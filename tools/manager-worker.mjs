#!/usr/bin/env node
// Manager Worker — one employee, one brief, one small diff.
//
// The manager files a brief as an issue. This script is what actually does the work for
// that employee: it reads the brief, asks the AI for a minimal edit set, proves the result
// parses, and opens a DRAFT pull request. It can only write inside its own charter.
//
// Usage:
//   node tools/manager-worker.mjs --employee mechanic --issue 42
//   node tools/manager-worker.mjs --employee docs-scribe --task "refresh README" --dry-run
//   node tools/manager-worker.mjs --list
//   node tools/manager-worker.mjs --selftest
//
// Never touches: manager/, .github/, workers/, tools/save.sh. Never a secret. Never main.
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
const arg = (name, dflt = "") => { const i = argv.indexOf(name); return i >= 0 ? (argv[i + 1] || "") : dflt; };
const FLAG = (n) => argv.includes(n);
const DRY = FLAG("--dry-run");
const SELFTEST = FLAG("--selftest");
const LIST = FLAG("--list");
const FORCE = FLAG("--force");
const EMPLOYEE = arg("--employee");
const ISSUE = arg("--issue");
const TASK = arg("--task");

const F = { policy: "manager/policy.json", config: "manager/config.json", staff: "manager/employees.json" };
let TOKEN = "";
const say = (...a) => console.log(...a);
const short = (s, n = 300) => (s || "").toString().replace(/\s+/g, " ").trim().slice(0, n);
const loadJson = async (p, d = null) => { try { return JSON.parse(await fs.readFile(p, "utf8")); } catch { return d; } };
const isProtected = (f, policy) => (policy.protectedPaths || []).some((x) => (x.endsWith("/") ? f.startsWith(x) : f === x));

async function gh(p, init = {}) {
  const res = await fetch(API + p, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "agent-hq-manager-worker",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers || {})
    },
    signal: AbortSignal.timeout(30000)
  });
  if (res.status === 204) return null;
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  if (res.status === 404 || res.status === 422) return null;
  if (!res.ok) throw new Error(`${init.method || "GET"} ${p} -> HTTP ${res.status}: ${short(data?.message || text, 150)}`);
  return data;
}

// ---------------------------------------------------------------- the charter is the law
// An employee may write only inside its own mayWrite paths, minus everything protected.
export function mayWrite(file, employee, policy) {
  if (!file || typeof file !== "string") return false;
  if (file.includes("\\") || file.startsWith("/") || file.includes("..")) return false;
  if (isProtected(file, policy)) return false;
  const roots = employee?.mayWrite || [];
  return roots.some((r) => (r.endsWith("/") ? file.startsWith(r) : file === r));
}

// Apply one edit and return the new text, or null when the anchor is not unique.
export function applyEdit(before, edit) {
  const find = edit?.find || "";
  const replace = edit?.replace ?? "";
  if (!find) return null;
  const n = before.split(find).length - 1;
  if (n !== 1) return null;
  return before.replace(find, () => replace);
}

export function looksLikeSecret(text) {
  return /(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[baprs]-[A-Za-z0-9-]{10,})/.test(text || "");
 }

// ---------------------------------------------------------------- context for the AI
async function candidateFiles(employee, policy, config, brief = "") {
  const tree = await gh(`/repos/${REPO}/git/trees/HEAD?recursive=1`).catch(() => null);
  const files = (tree?.tree || []).filter((t) => t.type === "blob").map((t) => t.path);
  const writable = files.filter((f) => mayWrite(f, employee, policy) && /\.(mjs|js|json|md|html|css|py)$/.test(f));
  // Rank by relevance to the brief so the file the brief is about reaches the
  // prompt. Tree order alone once buried tools/audit.mjs under unrelated files
  // and the worker declined a brief it was chartered to fix.
  const tokens = [...new Set(String(brief).toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 4))];
  const score = (f) => {
    const p = f.toLowerCase();
    const stem = p.split("/").pop().replace(/\.[^.]+$/, "");
    let s = 0;
    for (const t of tokens) {
      if (stem === t) s += 5;
      else if (p.includes(t)) s += 2;
    }
    return s;
  };
  const ranked = writable
    .filter((f) => !(f.startsWith("reports/") && f.endsWith(".md")))
    .map((f, i) => ({ f, i, s: score(f) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.f);
  // Cap hard: this is a prompt, not a repo dump.
  const picked = ranked.slice(0, config.hire?.contextFiles || 6);
  return { writable, picked };
}

// Oversized files used to vanish from context entirely, so the model could not
// see the very file a brief named. Show exact-line windows around brief-token
// matches instead; anchors inside a window stay byte-exact for edits.
function excerptFor(text, brief, cap) {
  const lines = text.split("\n");
  const tokens = [...new Set(String(brief || "").toLowerCase().match(/[a-z0-9][a-z0-9_-]{3,}/g) || [])];
  const hits = [];
  lines.forEach((line, i) => { const low = line.toLowerCase(); if (tokens.some((t) => low.includes(t))) hits.push(i); });
  const windows = [];
  for (const h of hits) {
    const start = Math.max(0, h - 25), end = Math.min(lines.length, h + 26);
    const last = windows[windows.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end); else windows.push([start, end]);
    if (windows.reduce((n, w) => n + (w[1] - w[0]), 0) > 400) break;
  }
  if (!windows.length) windows.push([0, Math.min(lines.length, 120)]);
  let out = `[excerpt: full file is ${lines.length} lines, too large for context; exact lines shown]\n`;
  for (const [a, b] of windows) {
    out += `\n// lines ${a + 1}-${b}\n` + lines.slice(a, b).join("\n");
    if (out.length > cap) break;
  }
  return out.slice(0, cap);
}

async function readFileText(file, ref = "HEAD") {
  const j = await gh(`/repos/${REPO}/contents/${encodeURIComponent(file).replace(/%2F/g, "/")}?ref=${ref}`).catch(() => null);
  if (!j?.content) return null;
  return Buffer.from(j.content, "base64").toString("utf8");
}

// ---------------------------------------------------------------- AI
async function plan(system, prompt) {
  const { ask } = await import("../ai-ask.mjs");
  const out = await ask(system, prompt, { json: true, temperature: 0.2, strong: false, who: `manager-worker` });
  const d = typeof out === "string" ? JSON.parse(out.replace(/^```(?:json)?|```$/g, "").trim()) : out;
  return {
    summary: short(d?.summary, 800),
    edits: Array.isArray(d?.edits) ? d.edits.slice(0, 4) : [],
    blocked: short(d?.blocked, 400)
  };
}

// ---------------------------------------------------------------- main
async function main() {
  const policy = await loadJson(F.policy);
  const config = await loadJson(F.config);
  const staff = await loadJson(F.staff, { employees: [] });
  if (!policy || !config) { console.error("manager/policy.json or config.json missing; refusing to run"); process.exitCode = 1; return; }
  const people = staff.employees || [];

  if (LIST) { say(people.map((e) => `${e.id.padEnd(18)} ${(e.mayWrite || []).join(", ")}`).join("\n")); return; }

  const employee = people.find((e) => e.id === EMPLOYEE);
  if (!employee) { console.error(`unknown employee "${EMPLOYEE}". Known: ${people.map((e) => e.id).join(", ")}`); process.exitCode = 2; return; }

  if (!EMPLOYEE || (!ISSUE && !TASK)) {
    console.error("usage: --employee <id> (--issue <n> | --task <text>) [--dry-run] [--force]");
    process.exitCode = 2; return;
  }

  const t = await resolveWriteToken({ repo: REPO, permissions: policy.token.requestedPermissions });
  TOKEN = t.token;
  if (!TOKEN) { console.error(`no usable token: ${t.detail}`); process.exitCode = 1; return; }
  say(`token: ${t.mode} — ${t.detail}`);

  // The brief
  let brief = TASK;
  let issue = null;
  const labels = [];
  if (ISSUE) {
    issue = await gh(`/repos/${REPO}/issues/${ISSUE}`).catch(() => null);
    if (!issue) { console.error(`issue #${ISSUE} not found`); process.exitCode = 2; return; }
    labels.push(...(issue.labels || []).map((l) => (typeof l === "string" ? l : l.name).toLowerCase()));
    brief = `${issue.title}\n\n${issue.body || ""}`;
    // Briefs get corrected in comments; the worker must see those corrections,
    // not only the original body. Latest comments ride along, capped.
    try {
      const comments = await gh(`/repos/${REPO}/issues/${ISSUE}/comments?per_page=20`);
      const usable = (Array.isArray(comments) ? comments : []).filter((c) => c && c.body);
      if (usable.length) brief += "\n\n## Later comments on this brief (newest last; corrections here override the body above)\n\n" + usable.slice(-6).map((c) => `### ${c.user?.login || "comment"}\n${String(c.body).slice(0, 1500)}`).join("\n\n");
    } catch { /* comments are context, never a hard dependency */ }
    const assigned = labels.filter((l) => l.startsWith("agent:") && l !== "agent:ready");
    if (assigned.length && !assigned.includes(`agent:${employee.id}`)) {
      console.error(`issue #${ISSUE} belongs to ${assigned.join(", ")}, not ${employee.id}`);
      process.exitCode = 2; return;
    }
    if (!labels.includes("agent:ready") && !FORCE) {
      console.error(`issue #${ISSUE} is not marked agent:ready — the owner has not approved this brief`);
      process.exitCode = 3; return;
    }
  }

  const { picked } = await candidateFiles(employee, policy, config, brief);
  const context = [];
  for (const f of picked) {
    const text = await readFileText(f);
    if (text == null) continue;
    context.push(`===== FILE: ${f} =====\n${Buffer.byteLength(text, "utf8") > 12000 ? excerptFor(text, brief, 12000) : text}`);
  }

  const system = `You are ${employee.name}, one employee inside a small personal automation repo.
Your charter: ${employee.charter}
You work by editing existing files with exact find/replace pairs. You do not create new architecture,
you do not touch workflows, workers or the manager's own files, and you never write a secret.
Repo rules: agents draft and recommend; nothing is published, spent or sent without the owner's approval.
If the brief needs anything outside your charter, set "blocked" and return no edits.
Reply with JSON only.`;

  const prompt = `BRIEF${issue ? ` (issue #${issue.number})` : ""}:
${brief}

YOU MAY EDIT ONLY THESE PATHS: ${(employee.mayWrite || []).join(", ")}
FORBIDDEN: .github/, workers/, manager/, tools/save.sh, any secret, any file not listed above.

FILES YOU CAN SEE:
${context.join("\n\n") || "(no readable files matched your charter)"}

Return JSON exactly:
{"summary":"2-3 plain sentences for the owner: what you did and how to check it",
 "edits":[{"path":"one of your paths","find":"exact text appearing once in that file","replace":"new text"}],
 "blocked":"empty string, or why this brief is outside your charter"}
At most 4 edits. Keep each edit small. Copy "find" character for character.`;

  let p;
  try { p = await plan(system, prompt); }
  catch (e) { console.error(`the AI call failed: ${short(e.message, 200)}`); process.exitCode = 1; return; }

  if (p.blocked) { say(`blocked: ${p.blocked}`); if (issue && !DRY) await comment(issue.number, `**${employee.name}** can't take this one.\n\n> ${p.blocked}\n\nNeeds a person, or a different employee.`); return; }
  if (!p.edits.length) { say("no edits proposed"); if (issue && !DRY) await comment(issue.number, `**${employee.name}** found nothing safe to change.`); return; }

  // Validate every edit before a single byte is written.
  const byFile = new Map();
  for (const e of p.edits) {
    if (!mayWrite(e.path, employee, policy)) { say(`refused: ${e.path} is outside the charter`); continue; }
    const before = byFile.has(e.path) ? byFile.get(e.path).text : await readFileText(e.path);
    if (before == null) { say(`refused: ${e.path} does not exist`); continue; }
    const after = applyEdit(before, e);
    if (after == null) { say(`refused: the anchor for ${e.path} is not unique`); continue; }
    if (looksLikeSecret(after)) { say(`refused: ${e.path} would contain a credential`); continue; }
    byFile.set(e.path, { text: after, before, steps: [...(byFile.get(e.path)?.steps || []), short(e.replace, 120)] });
  }
  if (!byFile.size) { say("nothing survived validation; opening no pull request"); process.exitCode = 4; return; }

  // Prove the result parses.
  for (const [file, v] of byFile) {
    if (file.endsWith(".json")) { try { JSON.parse(v.text); } catch { say(`refused: ${file} would be invalid JSON`); byFile.delete(file); } }
    if (/\.(mjs|js|cjs)$/.test(file)) {
      const tmp = path.join(os.tmpdir(), `wk-${Date.now()}-${path.basename(file)}`);
      await fs.writeFile(tmp, v.text);
      try { await exec(process.execPath, ["--check", tmp]); } catch { say(`refused: ${file} would not parse`); byFile.delete(file); }
    }
  }
  if (!byFile.size) { say("the only candidate change did not parse; stopping"); process.exitCode = 4; return; }

  if (DRY) {
    say(`would open a draft PR touching: ${[...byFile.keys()].join(", ")}`);
    for (const [f, v] of byFile) say(`\n--- ${f}\n${v.text.slice(0, 600)}`);
    return;
  }

  const base = (await gh(`/repos/${REPO}`))?.default_branch || "main";
  const ticket = issue ? `issue-${issue.number}` : `task-${Date.now().toString(36)}`;
  const branch = `worker/${employee.id}/${ticket}`;
  const head = await gh(`/repos/${REPO}/git/ref/heads/${base}`);
  const made = await gh(`/repos/${REPO}/git/refs`, { method: "POST", body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: head.object.sha }) }).catch(() => null);
  if (!made) { console.error(`could not create branch ${branch} (already exists?)`); process.exitCode = 1; return; }

  for (const [file, v] of byFile) {
    const cur = await gh(`/repos/${REPO}/contents/${file}?ref=${branch}`).catch(() => null);
    await gh(`/repos/${REPO}/contents/${file}`, {
      method: "PUT",
      body: JSON.stringify({
        message: `${employee.name}: ${short(issue?.title || "task", 60)}`,
        content: Buffer.from(v.text, "utf8").toString("base64"),
        branch,
        ...(cur?.sha ? { sha: cur.sha } : {})
      })
    });
  }

  const pr = await gh(`/repos/${REPO}/pulls`, {
    method: "POST",
    body: JSON.stringify({
      title: `${employee.name}: ${short(issue?.title || TASK, 80)}`,
      head: branch,
      base,
      draft: true,
      body: [
        `**${employee.name}** worked issue ${issue ? `#${issue.number}` : "(direct task)"}.`,
        ``,
        p.summary,
        ``,
        `Files: ${[...byFile.keys()].map((f) => `\`${f}\``).join(", ")}`,
        ``,
        `Every edit was checked for: charter path, exact anchor, no credential, valid syntax.`,
        ``,
        `_Draft. It is never merged automatically. Read the diff, then mark it ready and add \`${policy.merge.requiredLabel}\`._`
      ].join("\n")
    })
  }).catch(() => null);

  if (!pr) { console.error("could not open the pull request"); process.exitCode = 1; return; }
  say(`opened ${pr.html_url}`);
  if (issue) await comment(issue.number, `**${employee.name}** opened a draft pull request: ${pr.html_url}\n\n${p.summary}`);
}

async function comment(n, body) {
  await gh(`/repos/${REPO}/issues/${n}/comments`, { method: "POST", body: JSON.stringify({ body }) }).catch(() => null);
}

// ---------------------------------------------------------------- selftest
function selftest() {
  const policy = { protectedPaths: [".github/", "workers/", "manager/", "tools/save.sh"] };
  const mechanic = { id: "mechanic", mayWrite: ["tools/", "scout/", "content/", "reports/"] };
  const changes = [
    ["its own folder is fine", mayWrite("tools/x.mjs", mechanic, policy), true],
    ["workflows are never writable", mayWrite(".github/workflows/a.yml", mechanic, policy), false],
    ["workers are never writable", mayWrite("workers/sales/worker.js", mechanic, policy), false],
    ["the org chart is never writable", mayWrite("manager/employees.json", mechanic, policy), false],
    ["path traversal is refused", mayWrite("tools/../../etc/passwd", mechanic, policy), false],
    ["absolute paths are refused", mayWrite("/etc/passwd", mechanic, policy), false],
    ["outside the charter is refused", mayWrite("friday/index.html", mechanic, policy), false],
    ["a unique anchor applies", applyEdit("a\nb\nc", { find: "b", replace: "B" }), "a\nB\nc"],
    ["a repeated anchor is refused", applyEdit("x x", { find: "x", replace: "y" }), null],
    ["a missing anchor is refused", applyEdit("abc", { find: "z", replace: "y" }), null],
    ["a pat is spotted", looksLikeSecret("const k = 'ghp_0123456789abcdefghijABCDEF';"), true],
    ["a private key is spotted", looksLikeSecret("-----BEGIN OPENSSH PRIVATE KEY-----"), true],
    ["ordinary code is clean", looksLikeSecret("const x = process.env.GEMINI_API_KEY;"), false]
  ];
  let bad = 0;
  for (const [name, got, want] of changes) {
    const pass = got === want;
    if (!pass) bad++;
    say(`${pass ? "ok  " : "FAIL"}  ${name}${pass ? "" : `  (got ${JSON.stringify(got)}, want ${JSON.stringify(want)})`}`);
  }
  say(bad ? `\n${bad} charter check(s) failed` : "\nthe charter holds");
  process.exitCode = bad ? 1 : 0;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (SELFTEST) selftest();
else if (isMain) main().catch((e) => { console.error("worker failed:", e.message); process.exitCode = 1; });
