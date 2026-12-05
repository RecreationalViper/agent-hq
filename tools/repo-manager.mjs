#!/usr/bin/env node
// Repo Manager v2 — the agent that runs the repo.
//
// Every run, in order:
//   1. Reads manager/policy.json. If it is missing or malformed, it refuses to run.
//      Policy is code. The AI never gets to argue with it.
//   2. Mints a one-hour GitHub App token downscoped to exactly those permissions.
//   3. Failure scan: finds failed/timed-out runs, downloads only the failing job's log
//      tail, keeps the error lines, asks ai-ask.mjs (Gemini first, Groq/Claude backup)
//      what broke. Retries flaky runs once. Escalates repeats.
//   4. Heartbeat: finds scheduled agents that stopped running entirely.
//   5. Delegates: files a briefed issue at the employee whose charter covers the failure.
//   6. Hires: when a failure keeps recurring with nobody responsible, drafts a new
//      employee and opens a pull request for you to approve.
//   7. Fixes (--fix): writes a high-confidence repair to a branch, validates it parses,
//      opens a draft PR. Never to main.
//   8. Merges: only green, only labeled, never protected paths, never drafts.
//   9. Reports to reports/repo-manager.md and Discord, and once a week writes a digest.
//
// Flags: --dry-run  --fix  --prs  --delegate  --digest  --org  --selftest
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import { resolveWriteToken } from "./manager-app-auth.mjs";

const exec = promisify(execFile);
const REPO = process.env.GITHUB_REPOSITORY || "RecreationalViper/agent-hq";
const API = process.env.GITHUB_API_BASE || "https://api.github.com";
const argv = process.argv.slice(2);
const FLAG = (n) => argv.includes(n);
const DRY = FLAG("--dry-run");
const DO_FIX = FLAG("--fix");
const PRS_ONLY = FLAG("--prs");
const DO_DELEGATE = true; // config.delegate.enabled is the real switch
const FORCE_DIGEST = FLAG("--digest");
const ORG_ONLY = FLAG("--org");
const SELFTEST = FLAG("--selftest");

const F = { policy: "manager/policy.json", config: "manager/config.json", staff: "manager/employees.json", state: "manager/state.json" };
let TOKEN = "";
let MODE = "none";
let TOKEN_DETAIL = "";

const say = (...a) => console.log(...a);
const short = (s, n = 300) => (s || "").toString().replace(/\s+/g, " ").trim().slice(0, n);
const stamp = (d = new Date()) => d.toISOString().replace("T", " ").slice(0, 16);

// ------------------------------------------------------------------ GitHub
async function gh(p, init = {}) {
  const res = await fetch(API + p, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "agent-hq-repo-manager",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers || {})
    },
    signal: AbortSignal.timeout(30000)
  });
  if (res.status === 204) return null;
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (res.status === 404 || res.status === 422) return null; // expected absences (no checks, label missing)
  if (!res.ok) throw new Error(`${init.method || "GET"} ${p} -> HTTP ${res.status}: ${short(data?.message || text, 160)}`);
  return data;
}

async function loadJson(p, fallback = null) {
  try { return JSON.parse(await fs.readFile(p, "utf8")); } catch { return fallback; }
}
async function saveJson(p, v) {
  await fs.mkdir(path.dirname(p), { recursive: true });
  await fs.writeFile(p, JSON.stringify(v, null, 1) + "\n");
}

// ------------------------------------------------------------------ policy gates
export function isProtected(file, policy) {
  return (policy.protectedPaths || []).some((x) => (x.endsWith("/") ? file.startsWith(x) : file === x));
}

export function mergeDecision({ pr, files, checks, policy, config, approved, defaultBranch }) {
  const m = policy.merge;
  const labels = (pr.labels || []).map((l) => (typeof l === "string" ? l : l.name).toLowerCase());
  const no = (reason, code) => ({ ok: false, reason, code });

  if (pr.state !== "open") return no("not open", "state");
  if (pr.draft) return no("draft — a draft is never merged by a robot", "draft");
  if (pr.base?.ref !== defaultBranch) return no(`targets ${pr.base?.ref}, not ${defaultBranch}`, "base");
  if (m.holdLabel && labels.includes(m.holdLabel.toLowerCase())) return no(`held by "${m.holdLabel}"`, "hold");
  if (!approved) return no(`no "${m.requiredLabel}" label`, "label");
  if (pr.head?.repo?.fork && !m.allowForks) return no("comes from a fork", "fork");
  if (pr.mergeable === false) return no("has conflicts", "conflict");

  const blocked = (files || []).filter((f) => isProtected(f, policy));
  if (blocked.length) return no(`touches a protected path: ${blocked[0]}`, "protected");

  const runs = checks.runs || [];
  const pending = runs.filter((c) => c.status !== "completed");
  if (pending.length) return no(`${pending.length} check(s) still running`, "pending");
  const bad = runs.filter((c) => !m.acceptedConclusions.includes((c.conclusion || "").toLowerCase()));
  if (bad.length) return no(`failing check: ${bad[0].name} (${bad[0].conclusion})`, "red");
  const ok = runs.filter((c) => (c.conclusion || "").toLowerCase() === "success");
  if (m.requireAtLeastOneCheck && ok.length === 0) return no("no check has passed yet", "nocheck");

  return { ok: true, reason: `${ok.length} check(s) green, nothing protected`, code: "ok" };
}

// Can a robot rewrite this file at all?
export function fixableFile(file, content, policy, cfg) {
  const a = cfg.autoFix;
  if (isProtected(file, policy)) return false;
  if (!a.allowExtensions.some((e) => file.endsWith(e))) return false;
  if (Buffer.byteLength(content, "utf8") > a.maxFileBytes) return false;
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(content)) return false;
  if (/(ghp_|github_pat_|sk-ant-|AIza[0-9A-Za-z_-]{30,})/.test(content)) return false;
  return true;
}

// How often should this cron fire, in hours? The heartbeat uses it to decide what
// "silent" means for each workflow, so it must understand steps, not just "*".
export function cronGapHours(cron) {
  const f = String(cron || "").trim().split(/\s+/);
  if (f.length < 5) return 24;
  const [min, hour, dom, , dow] = f;

  const runsPerHour = /^\*\/\d+$/.test(min)
    ? 60 / Number(min.slice(2))
    : /[,-]/.test(min) ? min.split(",").length : 1;
  const activeHoursPerDay = hour === "*"
    ? 24
    : /^\*\/\d+$/.test(hour) ? 24 / Number(hour.slice(2))
    : /[,-]/.test(hour) ? hour.split(",").length
    : 1;
  const runsPerDay = activeHoursPerDay * runsPerHour;

  if (dow !== "*") return 24 * 7;          // weekly or rarer
  if (dom !== "*") return 24 * 30;         // monthly or rarer
  return +(24 / runsPerDay).toFixed(3);
}

// ------------------------------------------------------------------ logs
export function errorLines(text, cap = 120) {
  const lines = String(text || "").split(/\r?\n/).map((l) => l.replace(/\x1b\[[0-9;]*m/g, "").trim()).filter(Boolean);
  const hits = [];
  const re = /(##\[error\]|error:|Error:|SyntaxError|TypeError|ReferenceError|RangeError|Traceback|ENOENT|EACCES|ETIMEDOUT|Cannot find|is not defined|unexpected token|Process completed with exit code|fatal:|FAILED|failed to|timed out|permission denied|\b(401|403|404|429|500|502|503)\b)/i;
  for (let i = 0; i < lines.length; i++) {
    if (!re.test(lines[i])) continue;
    hits.push(lines[i]);
    if (lines[i + 1] && /^\s+at |^ {4}/.test(lines[i + 1])) hits.push(lines[i + 1].trim());
  }
  if (!hits.length) hits.push(...lines.slice(-30));
  return { lines: hits.slice(-cap), total: lines.length };
}

async function logExcerpt(runId, maxChars) {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "rm-"));
  const zip = path.join(tmp, "logs.zip");
  const res = await fetch(`${API}/repos/${REPO}/actions/runs/${runId}/logs`, {
    headers: { Authorization: `Bearer ${TOKEN}`, "User-Agent": "agent-hq-repo-manager" },
    redirect: "follow",
    signal: AbortSignal.timeout(60000)
  });
  if (!res.ok) return { text: `(log download refused: HTTP ${res.status})`, jobs: [] };
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength > 40 * 1024 * 1024) return { text: "(logs too large to read)", jobs: [] };
  await fs.writeFile(zip, buf);
  try { await exec("unzip", ["-o", "-q", zip, "-d", tmp]); }
  catch { return { text: "(could not unzip logs)", jobs: [] }; }

  const entries = (await fs.readdir(tmp, { recursive: true })).filter((f) => f.endsWith(".txt")).sort();
  const jobs = [];
  for (const rel of entries) {
    const body = await fs.readFile(path.join(tmp, rel), "utf8").catch(() => "");
    if (!body || !/(##\[error\]|exit code|Error|error|failed|FAILED)/.test(body)) continue;
    const { lines } = errorLines(body);
    if (lines.length) jobs.push({ job: path.basename(path.dirname(rel)), step: path.basename(rel, ".txt"), lines });
  }
  jobs.sort((a, b) => b.lines.length - a.lines.length);
  const top = jobs.slice(0, 2);
  let text = top.map((j) => `--- ${j.job} / ${j.step}\n${j.lines.join("\n")}`).join("\n\n");
  if (text.length > maxChars) text = text.slice(-maxChars);
  return { text: text || "(no error lines found)", jobs: top.map((j) => ({ job: j.job, step: j.step })) };
}

// ------------------------------------------------------------------ AI
const SYSTEM = `You are the repo manager of a small personal automation repo on GitHub Actions.
Rule of that repo: agents draft and recommend; nothing is published, spent or sent without the owner's approval.
You are given one failed run. Name the actual error, then the smallest fix. Never invent a log line.
Never suggest adding, printing or rotating a secret yourself — if a secret is the problem, say which one and stop.
Categories you may use: config, missing-secret, code-bug, dependency, network, quota, permissions, docs, flaky, unknown.
Reply with JSON only.`;

export function parseDiagnosis(out) {
  const d = typeof out === "string" ? JSON.parse(out.replace(/^```(?:json)?|```$/g, "").trim()) : out;
  return {
    cause: short(d?.cause, 600) || "no cause given",
    category: short(d?.category, 40) || "unknown",
    fix: short(d?.fix, 800) || "no fix given",
    confidence: String(d?.confidence || "low").toLowerCase(),
    autofixable: Boolean(d?.autofixable) && Array.isArray(d?.files) && d.files.length > 0,
    files: Array.isArray(d?.files) ? d.files.slice(0, 4) : [],
    ownerAction: short(d?.ownerAction, 300),
    retryWorthIt: Boolean(d?.retryWorthIt),
    employee: short(d?.employee, 40)
  };
}

async function diagnose(ctx) {
  const { ask } = await import("../ai-ask.mjs");
  const prompt = `Workflow: ${ctx.workflow}
Run: ${ctx.url}
Branch: ${ctx.branch}  Event: ${ctx.event}  Attempt: ${ctx.attempt}
Commit: ${ctx.commit}
Changed files: ${ctx.changed.join(", ") || "(none)"}
Workflow file (head):
${ctx.yaml || "(unavailable)"}

Failing step and error lines:
${ctx.logs}

Employees available: ${ctx.staff.map((e) => `${e.id} (${e.charter})`).join(" | ")}

Return JSON exactly:
{"cause":"...","category":"...","fix":"...","confidence":"high|medium|low",
 "autofixable":true|false,"files":[{"path":"...","content":"complete file"}],
 "employee":"one id from the list, or \\"\\"","ownerAction":"...","retryWorthIt":true|false}
Set autofixable false and files [] unless you are certain of the entire corrected file.
Never return a file under .github/, workers/ or manager/.`;

  const out = await ask(SYSTEM, prompt, { json: true, temperature: 0.2, strong: true, who: "repo-manager" });
  return parseDiagnosis(out);
}

// ------------------------------------------------------------------ failure scan
async function failedRuns(cfg) {
  const since = Date.now() - cfg.lookbackHours * 3600e3;
  const out = [];
  for (const status of ["failure", "timed_out"]) {
    const page = await gh(`/repos/${REPO}/actions/runs?status=${status}&per_page=50`).catch(() => null);
    for (const r of page?.workflow_runs || []) {
      if (Date.parse(r.created_at) < since) continue;
      if ((cfg.ignoreWorkflows || []).includes(r.name)) continue;
      if (out.some((x) => x.id === r.id)) continue;
      out.push(r);
    }
  }
  return out.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, cfg.maxRunsPerCheck);
}

async function changedFiles(sha) {
  const c = await gh(`/repos/${REPO}/commits/${sha}`).catch(() => null);
  return (c?.files || []).map((f) => f.filename).slice(0, 15);
}

async function workflowYaml(name) {
  const list = await gh(`/repos/${REPO}/contents/.github/workflows`).catch(() => null);
  const slug = (name || "").toLowerCase().replace(/\s+/g, "-");
  const hit = (list || []).find((f) => f.name.replace(/\.ya?ml$/, "").toLowerCase() === slug);
  if (!hit) return "";
  const f = await gh(`/repos/${REPO}/contents/${hit.path}`).catch(() => null);
  return f?.content ? Buffer.from(f.content, "base64").toString("utf8").slice(0, 2500) : "";
}

// ------------------------------------------------------------------ heartbeat
async function heartbeat(cfg, state, report) {
  if (!cfg.heartbeat?.enabled) return;
  const last = state.heartbeatAt ? Date.parse(state.heartbeatAt) : 0;
  if (!FORCE_DIGEST && Date.now() - last < cfg.heartbeat.everyHours * 3600e3) return;

  const wfs = await gh(`/repos/${REPO}/actions/workflows?per_page=100`).catch(() => null);
  for (const w of wfs?.workflows || []) {
    if (w.state !== "active") continue;
    // Only workflows that are actually on a timer can be "silent".
    const file = await gh(`/repos/${REPO}/contents/${w.path}`).catch(() => null);
    if (!file?.content) continue;
    const yml = Buffer.from(file.content, "base64").toString("utf8");
    if (!/^\s*schedule:/m.test(yml)) continue;
    const crons = [...yml.matchAll(/cron:\s*["']?([^"'\n]+)/g)].map((m) => m[1].trim());
    if (!crons.length) continue;
    const gap = Math.min(...crons.map(cronGapHours));

    const runs = await gh(`/repos/${REPO}/actions/workflows/${w.id}/runs?per_page=1`).catch(() => null);
    const lastRun = runs?.workflow_runs?.[0];
    const age = lastRun ? (Date.now() - Date.parse(lastRun.created_at)) / 3600e3 : Infinity;
    const limit = gap * 1.5 + Math.max(cfg.heartbeat.minGraceHours, gap);
    state.heartbeatSeen = state.heartbeatSeen || {};
    if (Number.isFinite(age) && age > limit) {
      if (state.heartbeatSeen[w.name] !== lastRun.id) {
        report.silent.push({ name: w.name, hours: Math.round(age), expected: gap, url: lastRun.html_url });
        state.heartbeatSeen[w.name] = lastRun.id;
      }
    } else {
      delete state.heartbeatSeen[w.name];
    }
  }
  state.heartbeatAt = new Date().toISOString();
}

// ------------------------------------------------------------------ delegation
async function ensureLabel(name) {
  const all = await gh(`/repos/${REPO}/labels?per_page=100`).catch(() => null);
  if ((all || []).some((l) => l.name === name)) return;
  await gh(`/repos/${REPO}/labels`, { method: "POST", body: JSON.stringify({ name, color: "5319e7", description: "Filed by the Repo Manager" }) }).catch(() => null);
}

export function briefFor({ d, run, staff, cfg }) {
  const who = staff.find((e) => e.id === d.employee) || staff[0];
  return [
    `**Filed by Repo Manager** after [run ${run.id}](${run.html_url}) failed.`,
    ``,
    `**Employee:** \`${who ? who.id : "unassigned"}\` — ${who ? who.charter : "no charter matched"}`,
    ``,
    `**What broke:** ${d.cause}`,
    ``,
    `**Proposed fix:** ${d.fix}`,
    ``,
    `**Category:** \`${d.category}\` · **Confidence:** \`${d.confidence}\``,
    d.ownerAction ? `\n**Owner action:** ${d.ownerAction}\n` : ``,
    `### Definition of done`,
    `- [ ] the failure no longer reproduces (re-run the workflow)`,
    `- [ ] the change is a branch and a pull request, never a push to the default branch`,
    `- [ ] nothing under \`.github/\`, \`workers/\` or \`manager/\` is edited`,
    `- [ ] no secret appears in code, comments or the pull request`,
    ``,
    ((cfg?.delegate?.readyCategories || []).includes(d.category)
      ? `_A worker starts on this brief automatically (category \`${d.category}\` is auto-ready). Remove \`agent:ready\` to pause it._`
      : `_Add \`agent:ready\` when this brief is good and a worker may start it._`)
  ].join("\n");
}

async function delegate(cfg, state, report, d, run, staff) {
  if (!cfg.delegate?.enabled || !DO_DELEGATE) return null;
  if (report.delegated.length >= cfg.delegate.maxIssuesPerRun) return null;
  const key = `${run.workflow_id}:${d.category}`;
  if (state.delegations[key]) {
    state.delegations[key].count = (state.delegations[key].count || 1) + 1;
    state.delegations[key].last = new Date().toISOString();
    return null;
  }
  const target = d.employee || cfg.delegate.byCategory[d.category] || "";
  const who = staff.find((e) => e.id === target);
  const label = `${cfg.delegate.labelPrefix}${target || "unassigned"}`;
  const title = `[${target || "triage"}] ${run.name} failed (${d.category})`;
  if (DRY) return { number: 0, url: "", title, dry: true };

  await ensureLabel(label);
  await ensureLabel(`${cfg.delegate.labelPrefix}ready`);
  const issue = await gh(`/repos/${REPO}/issues`, {
    method: "POST",
    body: JSON.stringify({ title, body: briefFor({ d, run, staff, cfg }), labels: [label] })
  }).catch(() => null);
  if (!issue) return null;
  // Auto-ready categories (config delegate.readyCategories) start their worker
  // immediately: the label is applied as its own call so the labeled event fires.
  // Other categories still wait for the owner to add the label.
  if ((cfg.delegate.readyCategories || []).includes(d.category)) {
    await gh(`/repos/${REPO}/issues/${issue.number}/labels`, {
      method: "POST",
      body: JSON.stringify({ labels: [`${cfg.delegate.labelPrefix}ready`] })
    }).catch(() => null);
  }
  state.delegations[key] = { count: 1, issue: issue.number, at: new Date().toISOString(), last: new Date().toISOString() };
  report.delegated.push({ number: issue.number, url: issue.html_url, title, employee: who?.name || target });
  return issue;
}

// ------------------------------------------------------------------ hiring
async function hire(cfg, state, report, staff, template) {
  if (!cfg.hire?.enabled) return null;
  if ((staff || []).length >= (cfg.hire.maxEmployees || 16)) return null;

  // A recurring, unowned failure is the signal. One-offs are noise.
  const repeats = Object.entries(state.delegations)
    .filter(([, v]) => (v.count || 1) >= (cfg.hire.afterRepeatedFailures || 3))
    .filter(([k]) => !state.hired[k]);
  if (!repeats.length) return null;
  const [key, info] = repeats[0];
  const [, category] = key.split(":");

  const base = `manager/hire-${category}-${Date.now().toString(36)}`;
  const candidate = {
    id: `specialist-${category}`,
    name: `${category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} Specialist`,
    charter: `Own every ${category} failure in this repo: diagnose it, fix it in a small diff, and report what changed.`,
    cadence: "on-failure",
    tier: "cheap",
    mayWrite: cfg.hire.writesOnly.slice(0, 3),
    escalates: "anything that needs a secret, a paid service or a workflow change",
    hiredAt: new Date().toISOString(),
    why: `\`${category}\` has failed ${info.count} times with no owner. Issue #${info.issue || "n/a"}.`
  };
  const next = { ...template, employees: [...(template.employees || []), candidate] };
  const content = JSON.stringify(next, null, 1) + "\n";

  if (DRY) return { dry: true, id: candidate.id, branch: base };

  const head = await gh(`/repos/${REPO}/git/ref/heads/${(await gh(`/repos/${REPO}`))?.default_branch || "main"}`);
  if (!head) return null;
  const branch = base;
  const made = await gh(`/repos/${REPO}/git/refs`, { method: "POST", body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: head.object.sha }) }).catch(() => null);
  if (!made) return null;
  const file = await gh(`/repos/${REPO}/contents/${F.staff}?ref=${branch}`).catch(() => null);
  await gh(`/repos/${REPO}/contents/${F.staff}`, {
    method: "PUT",
    body: JSON.stringify({ message: `Repo Manager: hire ${candidate.name}`, content: Buffer.from(content, "utf8").toString("base64"), branch, ...(file?.sha ? { sha: file.sha } : {}) })
  });
  const pr = await gh(`/repos/${REPO}/pulls`, {
    method: "POST",
    body: JSON.stringify({
      title: `Hire: ${candidate.name}`,
      head: branch,
      base: (await gh(`/repos/${REPO}`))?.default_branch || "main",
      draft: true,
      body: `The manager wants to hire an employee.\n\n**${candidate.name}** (\`${candidate.id}\`)\n\n> ${candidate.charter}\n\n**Why:** ${candidate.why}\n\n**May write:** ${candidate.mayWrite.map((p) => `\`${p}\``).join(", ")}\n**Cadence:** ${candidate.cadence}\n\nMerging this adds them to \`${F.staff}\`. \`manager/\` is protected, so the manager cannot merge this itself — hiring needs your approval.`
    })
  }).catch(() => null);
  if (pr) {
    state.hired[key] = pr.number;
    report.hired.push({ number: pr.number, url: pr.html_url, name: candidate.name, why: candidate.why });
  }
  return pr;
}

// ------------------------------------------------------------------ auto-fix
async function openFixPr(run, d, policy, cfg, defaultBranch) {
  const usable = d.files.filter((f) => f.path && typeof f.content === "string" && fixableFile(f.path, f.content, policy, cfg));
  if (!usable.length) return { skipped: "nothing the manager is allowed to write" };
  if (usable.length > cfg.autoFix.maxFiles) return { skipped: "too many files for one safe change" };

  for (const f of usable) {
    if (f.path.endsWith(".json")) { try { JSON.parse(f.content); } catch { return { skipped: `${f.path} would not be valid JSON` }; } }
    if (/\.(mjs|js|cjs)$/.test(f.path)) {
      const tmp = path.join(os.tmpdir(), `chk-${Date.now()}-${path.basename(f.path)}`);
      await fs.writeFile(tmp, f.content);
      try { await exec(process.execPath, ["--check", tmp]); } catch { return { skipped: `${f.path} would not parse` }; }
    }
  }

  if (DRY) return { skipped: "dry run", wouldWrite: usable.map((f) => f.path) };
  const branch = `manager/fix-${run.id}`;
  const base = await gh(`/repos/${REPO}/git/ref/heads/${defaultBranch}`);
  if (!base) return { skipped: `no ${defaultBranch}` };
  const made = await gh(`/repos/${REPO}/git/refs`, { method: "POST", body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: base.object.sha }) }).catch(() => null);
  if (!made) return { skipped: "branch already exists" };

  for (const f of usable) {
    const cur = await gh(`/repos/${REPO}/contents/${f.path}?ref=${branch}`).catch(() => null);
    await gh(`/repos/${REPO}/contents/${f.path}`, {
      method: "PUT",
      body: JSON.stringify({ message: `Repo Manager: fix ${run.name} (${f.path})`, content: Buffer.from(f.content, "utf8").toString("base64"), branch, ...(cur?.sha ? { sha: cur.sha } : {}) })
    });
  }
  const pr = await gh(`/repos/${REPO}/pulls`, {
    method: "POST",
    body: JSON.stringify({
      title: `Fix: ${run.name} failed (${d.category})`,
      head: branch, base: defaultBranch, draft: true,
      body: `Opened by **Repo Manager** after [run ${run.id}](${run.html_url}) failed.\n\n**Cause** — ${d.cause}\n\n**Fix** — ${d.fix}\n\nConfidence: **${d.confidence}**\nFiles: ${usable.map((f) => `\`${f.path}\``).join(", ")}\n\n_Draft. It is never merged automatically. Read the diff, then remove the draft and add \`${policy.merge.requiredLabel}\`._`
    })
  }).catch(() => null);
  return pr ? { number: pr.number, url: pr.html_url, files: usable.map((f) => f.path) } : { skipped: "could not open the PR" };
}

// ------------------------------------------------------------------ PR triage
async function checksFor(sha) {
  const runs = await gh(`/repos/${REPO}/commits/${sha}/check-runs?per_page=100`).catch(() => null);
  const statuses = await gh(`/repos/${REPO}/commits/${sha}/status`).catch(() => null);
  const list = [...(runs?.check_runs || [])];
  for (const s of statuses?.statuses || []) {
    list.push({ name: s.context, status: "completed", conclusion: s.state === "success" ? "success" : s.state === "pending" ? "queued" : "failure" });
  }
  return { runs: list };
}

async function prFiles(n) {
  const out = [];
  for (const page of [1, 2, 3]) {
    const f = await gh(`/repos/${REPO}/pulls/${n}/files?per_page=100&page=${page}`).catch(() => null);
    if (!f?.length) break;
    out.push(...f.map((x) => x.filename));
    if (f.length < 100) break;
  }
  return out;
}

async function triage(cfg, policy, state, report, defaultBranch, staff) {
  const prs = await gh(`/repos/${REPO}/pulls?state=open&per_page=50`).catch(() => null) || [];
  let merged = 0;

  for (const raw of prs) {
    const pr = await gh(`/repos/${REPO}/pulls/${raw.number}`).catch(() => null);
    if (!pr) continue;
    const checks = await checksFor(pr.head.sha);
    const files = await prFiles(pr.number);
    const labels = (pr.labels || []).map((l) => l.name.toLowerCase());

    // The label is the human's approval. The manager only ever reads it.
    const approved = labels.includes(policy.merge.requiredLabel.toLowerCase());
    const final = mergeDecision({ pr, files, checks, policy, config: cfg, approved, defaultBranch });

    if (final.ok) {
      if (merged >= cfg.merge.maxPerRun) { report.skipped.push(`#${pr.number} waiting — per-run merge cap`); continue; }
      if (DRY) { report.skipped.push(`#${pr.number} would merge (dry run)`); continue; }
      const res = await gh(`/repos/${REPO}/pulls/${pr.number}/merge`, {
        method: "PUT",
        body: JSON.stringify({ merge_method: policy.merge.mergeMethod, commit_title: `${pr.title} (#${pr.number})`, commit_message: `Merged by Repo Manager — ${final.reason}.` })
      }).catch((e) => ({ error: e.message }));
      if (res?.merged) {
        merged++;
        report.merged.push({ number: pr.number, title: pr.title, detail: final.reason });
        if (policy.merge.deleteBranch && pr.head?.ref && pr.head.repo?.full_name === REPO) {
          await gh(`/repos/${REPO}/git/refs/heads/${pr.head.ref}`, { method: "DELETE" }).catch(() => null);
        }
      } else {
        report.skipped.push(`#${pr.number} merge refused: ${short(res?.message || res?.error, 120)}`);
      }
      continue;
    }

    const failed = (checks.runs || []).find((c) => c.status === "completed" && c.conclusion && !policy.merge.acceptedConclusions.includes(c.conclusion.toLowerCase()));
    if (failed && state.prNotes[pr.head.sha] !== pr.number && !DRY) {
      const id = (failed.details_url || "").match(/runs\/(\d+)/)?.[1];
      const ex = id ? await logExcerpt(id, 900).catch(() => null) : null;
      await gh(`/repos/${REPO}/issues/${pr.number}/comments`, {
        method: "POST",
        body: JSON.stringify({ body: `**Repo Manager** — \`${failed.name}\` failed on \`${pr.head.sha.slice(0, 7)}\`.\n\n\`\`\`\n${(ex?.text || "(no log available)").slice(-900)}\n\`\`\`\n\n_Not merging: ${final.reason}._` })
      }).catch(() => null);
      state.prNotes[pr.head.sha] = pr.number;
    }
    if (final.code !== "pending" && final.code !== "nocheck") {
      report.waiting.push({ number: pr.number, title: pr.title, why: final.reason, ageDays: Math.floor((Date.now() - Date.parse(pr.created_at)) / 864e5) });
    }
  }
  return merged;
}

// ------------------------------------------------------------------ digest
function digest(cfg, state, report, staff) {
  const month = new Date().toISOString().slice(0, 7);
  const lines = [
    `# Repo Manager — weekly digest`,
    ``,
    `_${stamp()} UTC_`,
    ``,
    `## The week in the repo`,
    `- Runs diagnosed: **${state.stats.failures}** · merged pull requests: **${state.stats.merged}**`,
    `- Briefs filed for employees: **${state.stats.delegated}** · hires proposed: **${state.stats.hired}**`,
    `- AI calls this month: **${state.aiCalls[month] || 0}** / ${cfg.aiCallCapPerMonth}`,
    ``,
    `## The org`,
    ...(staff || []).map((e) => `- **${e.name}** (\`${e.id}\`) — ${e.charter} _(${e.cadence})_`),
    ``,
    `## Open briefs`,
    ...(report.openTasks.length ? report.openTasks.map((t) => `- [#${t.number}](${t.url}) ${t.title} — ${t.ageDays}d old`) : ["- none"]),
    ``,
    `## Waiting on you`,
    ...(report.waiting.length ? report.waiting.map((w) => `- #${w.number} ${w.title} — ${w.why}`) : ["- nothing"]),
    ``
  ];
  return lines.join("\n");
}

async function openTasks(cfg) {
  const issues = await gh(`/repos/${REPO}/issues?state=open&labels=${encodeURIComponent(cfg.delegate.labelPrefix + "ready")}&per_page=50`).catch(() => null) || [];
  return issues
    .filter((i) => !i.pull_request)
    .map((i) => ({ number: i.number, url: i.html_url, title: i.title, ageDays: Math.floor((Date.now() - Date.parse(i.created_at)) / 864e5) }))
    .filter((i) => i.ageDays >= 0);
}

// ------------------------------------------------------------------ report
function buildReport({ report, staff, policy, cfg }) {
  const out = [
    `# Repo Manager`,
    ``,
    `_${stamp()} UTC · \`${REPO}\` · token: \`${MODE}\` (${short(TOKEN_DETAIL, 90)})_`,
    ``
  ];

  if (report.paused) out.push(`> **Paused.** \`${policy.pause.env}\` is set or \`manager/PAUSED\` exists. Nothing was changed.`, ``);

  out.push(`## Broken runs`, ``);
  if (report.diagnoses.length) {
    for (const d of report.diagnoses) {
      out.push(`### ${d.workflow}`, ``);
      out.push(`**What broke:** ${d.cause}`, ``);
      out.push(`**Fix:** ${d.fix}`, ``);
      out.push(`_category \`${d.category}\` · confidence \`${d.confidence}\`${d.ownerAction ? ` · you: ${d.ownerAction}` : ""}_`, ``);
      if (d.retryAdvice) out.push(`_Worth re-running once — this looks transient._`, ``);
      if (d.fixPr?.number) out.push(`Draft fix: [#${d.fixPr.number}](${d.fixPr.url})`, ``);
      else if (d.fixPr?.skipped) out.push(`_No auto-fix: ${d.fixPr.skipped}._`, ``);
      if (d.issue?.number) out.push(`Briefed to ${d.issue.employee}: [#${d.issue.number}](${d.issue.url})`, ``);
      out.push(`[run](${d.url})`, ``);
    }
  } else {
    out.push(`None since the last check.`, ``);
  }

  if (report.silent.length) {
    out.push(`## Silent agents`, ``, `These are on a schedule but have not run when they should have:`, ``);
    for (const s of report.silent) out.push(`- **${s.name}** — last ran ${s.hours}h ago, expected every ~${s.expected}h ([run](${s.url}))`);
    out.push(``);
  }

  if (report.hired.length) {
    out.push(`## Hiring`, ``);
    for (const h of report.hired) out.push(`- **${h.name}** — [#${h.number}](${h.url}) · ${h.why}`);
    out.push(``, `_The hire is a pull request because \`manager/\` is protected. Mark it ready, read the charter, then merge._`, ``);
  }

  if (report.merged.length) {
    out.push(`## Merged`, ``);
    for (const m of report.merged) out.push(`- **#${m.number}** ${m.title} — ${m.detail}`);
    out.push(``);
  }

  if (report.waiting.length) {
    out.push(`## Waiting on you`, ``);
    for (const w of report.waiting) out.push(`- **#${w.number}** ${w.title} — ${w.why}${w.ageDays >= 7 ? ` · **${w.ageDays} days old**` : ""}`);
    out.push(``);
  }

  if (report.skipped.length) {
    out.push(`<details><summary>Not merged (${report.skipped.length})</summary>`, ``);
    for (const s of report.skipped) out.push(`- ${s}`);
    out.push(``, `</details>`, ``);
  }

  out.push(`## The org`, ``);
  for (const e of staff || []) out.push(`- \`${e.id}\` — ${e.charter}`);
  out.push(``);

  return out.join("\n");
}

// ------------------------------------------------------------------ main
async function main() {
  const policy = await loadJson(F.policy);
  if (!policy) { console.error(`refusing to run: ${F.policy} missing or unreadable`); process.exitCode = 1; return; }
  const cfg = await loadJson(F.config);
  if (!cfg) { console.error(`refusing to run: ${F.config} missing or unreadable`); process.exitCode = 1; return; }
  const staffFile = await loadJson(F.staff, { employees: [] });
  const staff = staffFile.employees || [];
  const state = await loadJson(F.state, {});
  state.handledRuns ||= {};
  state.prNotes ||= {};
  state.delegations ||= {};
  state.hired ||= {};
  state.aiCalls ||= {};
  state.stats ||= { failures: 0, merged: 0, delegated: 0, hired: 0 };
  const report = { diagnoses: [], silent: [], merged: [], waiting: [], skipped: [], delegated: [], hired: [], openTasks: [], paused: false };

  if (ORG_ONLY) {
    say(staff.map((e) => `${e.id.padEnd(18)} ${e.cadence.padEnd(12)} ${e.charter}`).join("\n"));
    return;
  }

  const paused = process.env[policy.pause.env] === "1" || (await fs.access("manager/PAUSED").then(() => true).catch(() => false));
  if (paused) report.paused = true;

  // The credential comes first: every API call below needs it.
  if (!paused) {
    const t = await resolveWriteToken({ repo: REPO, permissions: policy.token.requestedPermissions });
    TOKEN = t.token;
    MODE = t.mode;
    TOKEN_DETAIL = t.detail;
  } else {
    TOKEN = (process.env.MANAGER_TOKEN || process.env.GITHUB_TOKEN || "").trim();
    MODE = TOKEN ? "read-only" : "none";
    TOKEN_DETAIL = "paused: reporting only";
  }
  if (!TOKEN) { console.error(`no usable token: ${TOKEN_DETAIL}`); process.exitCode = 1; return; }
  say(`token: ${MODE} — ${TOKEN_DETAIL}`);

  const repo = await gh(`/repos/${REPO}`).catch(() => null);
  const defaultBranch = repo?.default_branch || "main";

  const month = new Date().toISOString().slice(0, 7);
  let callsLeft = cfg.aiCallCapPerMonth - (state.aiCalls[month] || 0);

  if (!PRS_ONLY && !paused) {
    const runs = await failedRuns(cfg);
    for (const run of runs) {
      if (state.handledRuns[run.id]) continue;
      if (report.diagnoses.length >= (cfg.maxDiagnosesPerRun || 3)) break;

      say(`diagnosing ${run.name} #${run.id}`);
      const logs = await logExcerpt(run.id, cfg.maxLogChars);
      let d;
      if (callsLeft <= 0) {
        d = { cause: "AI monthly cap reached, so this run was not diagnosed.", category: "unknown", fix: "Raise aiCallCapPerMonth or read the run yourself.", confidence: "low", autofixable: false, files: [], ownerAction: "", retryWorthIt: false, employee: "" };
      } else {
        try {
          d = await diagnose({
            workflow: run.name, url: run.html_url, branch: run.head_branch, event: run.event, attempt: run.run_attempt,
            commit: short(run.head_commit?.message?.split("\n")[0], 160),
            changed: await changedFiles(run.head_sha),
            yaml: await workflowYaml(run.name),
            logs: logs.text, staff
          });
          state.aiCalls[month] = (state.aiCalls[month] || 0) + 1;
          callsLeft--;
        } catch (e) {
          d = { cause: `The manager could not get a diagnosis (${short(e.message, 140)}).`, category: "unknown", fix: "Open the run and read the failing step.", confidence: "low", autofixable: false, files: [], ownerAction: "", retryWorthIt: false, employee: "" };
        }
      }

      // A transient cause is worth one more attempt — but the manager only *says so*.
      // Re-running someone else's workflow is an action with side effects, so it is the
      // owner's tap, not a robot's.
      const transient = (cfg.retryAdvice?.categories || ["flaky", "network", "quota", "unknown"]).includes(d.category);
      d.retryAdvice = Boolean(cfg.retryAdvice?.enabled && transient && (d.retryWorthIt || d.category !== "unknown"));

      if (DO_FIX && d.autofixable && d.confidence === cfg.autoFix.minConfidence) {
        try { d.fixPr = await openFixPr(run, d, policy, cfg, defaultBranch); }
        catch (e) { d.fixPr = { skipped: short(e.message, 140) }; }
      }

      const issue = await delegate(cfg, state, report, d, run, staff);
      if (issue) { d.issue = { number: issue.number, url: issue.html_url, employee: staff.find((e) => e.id === (d.employee || cfg.delegate.byCategory[d.category]))?.name || "unassigned" }; state.stats.delegated++; }

      d.id = run.id; d.workflow = run.name; d.url = run.html_url;
      report.diagnoses.push(d);
      state.handledRuns[run.id] = { at: new Date().toISOString(), workflow: run.name, category: d.category };
      state.stats.failures++;
    }

    await heartbeat(cfg, state, report).catch((e) => say(`heartbeat skipped: ${short(e.message, 120)}`));

    const hirePr = await hire(cfg, state, report, staff, staffFile).catch((e) => { say(`hire skipped: ${short(e.message, 140)}`); return null; });
    if (hirePr) state.stats.hired++;
  }

  if (!paused) {
    const merged = await triage(cfg, policy, state, report, defaultBranch, staff).catch((e) => { say(`pr triage: ${short(e.message, 160)}`); return 0; });
    state.stats.merged += merged;
  }

  report.openTasks = await openTasks(cfg).catch(() => []);

  // Keep state small.
  state.handledRuns = Object.fromEntries(
    Object.entries(state.handledRuns).sort((a, b) => String(b[1].at).localeCompare(String(a[1].at))).slice(0, 400)
  );
  state.lastRun = new Date().toISOString();

  const md = buildReport({ report, staff, policy, cfg });
  say(md);

  const isDigestDay = FORCE_DIGEST || new Date().getUTCDay() === ({ sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 }[cfg.digest.day] ?? 0);
  if (isDigestDay && !DRY) {
    const dg = digest(cfg, state, report, staff);
    await fs.mkdir(path.dirname(cfg.digest.path), { recursive: true });
    await fs.writeFile(cfg.digest.path, dg + "\n");
  }

  if (!DRY) {
    await fs.mkdir(path.dirname(cfg.reportPath), { recursive: true });
    await fs.writeFile(cfg.reportPath, md + "\n");
    await saveJson(F.state, state);
  }

  const urgent = report.diagnoses.filter((d) => d.category !== "flaky");
  if (!DRY && !paused && (urgent.length || report.merged.length || report.hired.length || report.silent.length)) {
    try {
      const { report: post } = await import("../discord.mjs");
      const title = urgent.length
        ? `${urgent.length} failed run${urgent.length > 1 ? "s" : ""} diagnosed${report.merged.length ? `, ${report.merged.length} merged` : ""}`
        : report.hired.length ? `Hiring proposal: ${report.hired[0].name}`
        : report.silent.length ? `${report.silent.length} silent agent${report.silent.length > 1 ? "s" : ""}`
        : `${report.merged.length} pull request${report.merged.length > 1 ? "s" : ""} merged`;
      const body = urgent.length
        ? urgent.map((d) => `**${d.workflow}** — ${d.cause}\nFix: ${d.fix}${d.issue?.url ? `\nBrief: ${d.issue.url}` : ""}${d.ownerAction ? `\nYou: ${d.ownerAction}` : ""}`).join("\n\n")
        : report.hired.length ? `${report.hired[0].name} — ${report.hired[0].url}`
        : report.silent.length ? report.silent.map((s) => `${s.name}: last ran ${s.hours}h ago`).join("\n")
        : report.merged.map((m) => `#${m.number} ${m.title}`).join("\n");
      for (const key of (Array.isArray(cfg.discord?.alerts) ? cfg.discord.alerts : [cfg.discord?.alerts || "alerts"])) await post(key, title, body).catch(() => null);
    } catch (e) { say(`discord skipped: ${short(e.message, 120)}`); }
  }

  if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, md + "\n").catch(() => null);
}

// ------------------------------------------------------------------ selftest
function selftest() {
  const policy = {
    protectedPaths: [".github/", "workers/", "manager/policy.json", "manager/employees.json", "tools/save.sh"],
    merge: { requiredLabel: "manager:merge", holdLabel: "manager:hold", acceptedConclusions: ["success", "neutral", "skipped"], allowForks: false, requireAtLeastOneCheck: true }
  };
  const cfg = { autoFix: { allowExtensions: [".mjs", ".json"], maxFileBytes: 1000 } };
  const green = { runs: [{ name: "checks", status: "completed", conclusion: "success" }] };
  const base = { state: "open", draft: false, base: { ref: "main" }, head: { repo: { fork: false } }, mergeable: true, labels: [{ name: "manager:merge" }] };
  const dec = (o = {}) => mergeDecision({ pr: { ...base, ...o.pr }, files: o.files || ["scout/x.mjs"], checks: o.checks || green, policy, config: cfg, approved: o.approved !== false, defaultBranch: "main" });

  const cases = [
    ["green, labeled, unprotected merges", dec().ok, true],
    ["no label blocks", dec({ approved: false }).code, "label"],
    ["draft blocks", dec({ pr: { draft: true } }).code, "draft"],
    ["red CI blocks", dec({ checks: { runs: [{ name: "x", status: "completed", conclusion: "failure" }] } }).code, "red"],
    ["a running check blocks", dec({ checks: { runs: [{ name: "x", status: "in_progress", conclusion: null }] } }).code, "pending"],
    ["no checks blocks", dec({ checks: { runs: [] } }).code, "nocheck"],
    ["workflow edit blocks", dec({ files: [".github/workflows/a.yml"] }).code, "protected"],
    ["employee file edit blocks", dec({ files: ["manager/employees.json"] }).code, "protected"],
    ["policy edit blocks", dec({ files: ["manager/policy.json"] }).code, "protected"],
    ["fork blocks", dec({ pr: { head: { repo: { fork: true } } } }).code, "fork"],
    ["hold wins", dec({ pr: { labels: [{ name: "manager:merge" }, { name: "manager:hold" }] } }).code, "hold"],
    ["conflict blocks", dec({ pr: { mergeable: false } }).code, "conflict"],
    ["can write a normal file", fixableFile("scout/scan.mjs", "export const a = 1;", policy, cfg), true],
    ["cannot write a workflow", fixableFile(".github/workflows/x.yml", "a: 1", policy, cfg), false],
    ["cannot write a key", fixableFile("scout/x.mjs", "-----BEGIN RSA PRIVATE KEY-----", policy, cfg), false],
    ["cannot write a token", fixableFile("scout/x.mjs", "const k='ghp_aaaaaaaaaaaaaaaaaaaaaaaaaaaa';", policy, cfg), false],
    ["weekly cron reads as 168h", cronGapHours("17 21 * * 0"), 168],
    ["half-hourly cron reads as 0.5h", cronGapHours("7,37 * * * *"), 0.5],
    ["daily cron reads as 24h", cronGapHours("41 10 * * *"), 24],
    ["every 3 hours reads as 3h", cronGapHours("23 */3 * * *"), 3],
    ["every 30 min reads as 0.5h", cronGapHours("11,41 * * * *"), 0.5],
    ["a stepped minute column is understood", cronGapHours("*/15 * * * *"), 0.25]
  ];
  let bad = 0;
  for (const [name, got, want] of cases) {
    const pass = got === want;
    if (!pass) bad++;
    say(`${pass ? "ok  " : "FAIL"}  ${name}${pass ? "" : `  (got ${got}, want ${want})`}`);
  }
  const s = errorLines("setup\n##[error]Process completed with exit code 1\nTypeError: x is not a function\n  at run (a.mjs:2:1)\n");
  const logOk = s.lines.some((l) => /TypeError/.test(l)) && s.lines.some((l) => /exit code 1/.test(l));
  if (!logOk) bad++; else say("ok    the log filter keeps the real error");
  say(bad ? `\n${bad} gate(s) regressed` : "\nall gates behave");
  process.exitCode = bad ? 1 : 0;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (SELFTEST) selftest();
else if (isMain) main().catch((e) => { console.error("repo-manager failed:", e.message); process.exitCode = 1; });
