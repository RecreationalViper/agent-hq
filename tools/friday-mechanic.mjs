// Friday Mechanic: Friday's self-repair loop.
// 1) Health-checks Friday, 2) reads her own error log and wish list, 3) asks AI for a small, safe code change,
// 4) checks it compiles, 5) opens a pull request. Nothing goes live until the owner taps Merge in the GitHub app.
// Usage: node tools/friday-mechanic.mjs [--dry-run]
import fs from "node:fs";
import crypto from "node:crypto";
import { execSync } from "node:child_process";
import { claudeChat, hasClaude } from "../claude-ai.mjs";
import { ask } from "../ai-ask.mjs";
import { alert } from "../discord.mjs";
import { resolveWriteToken } from "./manager-app-auth.mjs";

const DRY = process.argv.includes("--dry-run");
const REPO = process.env.GITHUB_REPOSITORY || "RecreationalViper/agent-hq";
const API = "https://foreverheld-sales.foreverheld.workers.dev/friday";
const key = crypto.createHash("sha256").update("friday-check:" + (process.env.PAYHIP_API_KEY || "").trim()).digest("hex");
const FILES = ["workers/sales/worker.js", "friday/index.html", "tools/friday-check.mjs", "friday/PLAN.md"];
// Everything she tries is remembered, so the next run doesn't repeat it, and shown in "What Friday did".
const tell = (body) => (DRY ? null : fetch(API + "/mechanic", { method: "POST", headers: { "x-friday-key": key, "content-type": "application/json" }, body: JSON.stringify(body) }).catch(() => {}));
async function giveUp(title, why) {
  console.log(`Stopped: ${title}: ${why}`);
  await tell({ attempt: { title, result: why }, did: `Tried to build "${title}" but stopped: ${why.slice(0, 120)}` });
  if (!DRY) await alert(`🔧 Friday tried to build "${title}" and stopped: ${why.slice(0, 300)}`).catch(() => {});
  process.exit(0);
}
// The manager's GitHub App opens the pull request: GitHub refuses it from the workflow's own token,
// and pull requests from the App also run the tests by themselves.
const gh = async (p, token, init = {}) => { const r = await fetch(`https://api.github.com/repos/${REPO}${p}`, { ...init, headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "content-type": "application/json" } }); return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) }; };
const MANUAL = Boolean(process.env.EXTRA_WISH?.trim());
// One upgrade at a time: if he hasn't decided on the last one, don't write (and pay for) another.
if (!DRY && !MANUAL) {
  const open = await gh("/pulls?state=open&per_page=100", process.env.GITHUB_TOKEN);
  if (!open.ok) throw new Error(`couldn't read open pull requests (GitHub ${open.status})`);
  const mine = open.data.find((p) => p.head.ref.startsWith("friday-mechanic/"));
  if (mine) { console.log(`Waiting for his decision on ${mine.html_url}`); process.exit(0); }
}
const sh = (c) => execSync(c, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

// 1) health check (answers stay in this run; only pass/fail notes go to the AI)
let health = "";
try { health = sh("node tools/friday-check.mjs"); } catch (e) { health = String(e.stdout || "") + String(e.stderr || ""); }
const problems = [];
for (const line of health.split("\n")) {
  if (/A \((5\d\d|4\d\d)\)|\[why |LIVE token: (?!200)|VOICE \((?!200)|should be 401\)/.test(line) && !/HTTP 401 \(should be 401\)/.test(line)) problems.push(`health: ${line.slice(0, 220)}`);
  const t = line.match(/\[(\d+\.\d)s\]/); if (t && Number(t[1]) > 25) problems.push(`slow answer (${t[1]}s): ${line.slice(0, 120)}`);
}

// 2) her own log + wishes
const mech = await fetch(API + "/mechanic", { headers: { "x-friday-key": key } }).then((r) => r.json()).catch(() => ({}));
const log = mech.log || [], wishes = mech.wishes || [], attempts = mech.attempts || [];
if (process.env.EXTRA_WISH?.trim()) wishes.push({ id: "manual", at: new Date().toISOString(), text: process.env.EXTRA_WISH.trim() });
console.log(`health problems: ${problems.length}, logged errors: ${log.length}, wishes: ${wishes.length}`);
// nothing broken and no wishes: build the next idea from her plan (friday/PLAN.md, "Mechanic's idea list")
if (!problems.length && !log.length && !wishes.length) {
  let plan = ""; try { plan = fs.readFileSync("friday/PLAN.md", "utf8"); } catch {}
  const idea = (plan.split("## Mechanic's idea list")[1] || "").split("\n").find((l) => l.startsWith("- [ ] "));
  if (!idea) { console.log("Friday is healthy, has no wishes, and the idea list is empty. Nothing to do."); process.exit(0); }
  wishes.push({ id: "plan", at: new Date().toISOString(), text: `${idea.slice(6)} (From her idea list in friday/PLAN.md: also change that line from "- [ ]" to "- [x]".)` });
  console.log(`Building the next planned idea: ${idea.slice(6, 120)}`);
}

// 3) ask for one small change
const code = FILES.map((f) => `===== FILE: ${f} =====\n${fs.readFileSync(f, "utf8")}`).join("\n\n");
const system = `You are Friday's mechanic: a careful senior engineer maintaining FRIDAY, a personal voice assistant that runs as a Cloudflare Worker (workers/sales/worker.js, ES module, no npm packages) with a phone web app (friday/index.html).
Pick the SINGLE most valuable item from the problems and wishes below and write the smallest correct change for it. Prefer fixing real errors over wishes.
HARD RULES (never break, never weaken):
- Keep every owner-only check (FRIDAY_KEY_SHA, the "owner" flag), the test key's limits, CORS limits, and the Claude monthly cap.
- Email must stay draft-first; sending only on a later "send it". Never add a way to move money, send payments, or refund without an explicit confirm step.
- Never put secrets, tokens, emails or personal data in code, comments, or the summary. The repo is public.
- Don't touch other agents, workflows or files outside: ${FILES.join(", ")}.
- Don't repeat anything under ALREADY TRIED unless you do it in a clearly different way that answers why it stopped. Never change a shared helper (like timeout()) to fix one feature.
- If the item needs a new paid service, a new secret, or owner sign-in, don't code it: set "skip" and explain what the owner must do.
Return ONLY JSON: {"item_ids":["ids you handled"], "title":"short PR title", "summary":"2-4 plain sentences for the owner: what was wrong or wanted, what you changed, how to test it by voice", "skip":null or "why", "edits":[{"file":"path","find":"exact text that appears exactly once in that file","replace":"new text"}]}
Edits: copy "find" text exactly from the file (whitespace included), keep each edit small, at most 6 edits.`;
const user = `PROBLEMS FROM TODAY'S HEALTH CHECK:\n${problems.join("\n") || "none"}\n\nFRIDAY'S ERROR LOG:\n${log.map((x) => `[${x.id}] ${x.at} ${x.kind}: ${x.text}`).join("\n") || "none"}\n\nFRIDAY'S WISH LIST (things he asked for that she couldn't do):\n${wishes.map((x) => `[${x.id}] ${x.at}: ${x.text}`).join("\n") || "none"}\n\nALREADY TRIED:\n${attempts.slice(-15).map((x) => `- ${x.at.slice(0, 10)} ${x.title}: ${x.result}`).join("\n") || "nothing yet"}\n\nCODE:\n${code}`;

let plan = null;
for (const tryIt of [
  async () => (hasClaude() ? claudeChat(system, user, { json: true, maxTokens: 6000, temperature: 0.2, who: "friday-mechanic" }) : null),
  async () => ask(system, user, { json: true, strong: true, temperature: 0.2, who: "friday-mechanic" })
]) {
  try {
    const raw = await tryIt();
    if (!raw) continue;
    plan = typeof raw === "string" ? JSON.parse(raw.match(/\{[\s\S]*\}/)[0]) : raw;
    if (plan) break;
  } catch (e) { console.log(`AI attempt failed: ${String(e.message || e).slice(0, 160)}`); }
}
if (!plan) { console.log("No AI could produce a plan this time."); await alert("🔧 Friday Mechanic: couldn't get an AI to write a fix today. Will retry tomorrow.").catch(() => {}); process.exit(0); }
if (plan.skip) {
  console.log(`Skipped: ${plan.skip}`);
  await alert(`🔧 **Friday Mechanic** needs you for one thing: ${String(plan.skip).slice(0, 600)}`).catch(() => {});
  if (!DRY && plan.item_ids?.length) await fetch(API + "/mechanic", { method: "POST", headers: { "x-friday-key": key, "content-type": "application/json" }, body: JSON.stringify({ clear: plan.item_ids }) }).catch(() => {});
  process.exit(0);
}

// 4) apply + check. Her own limits (what she may start, spend, and who owns her) are not hers to change.
const limits = fs.readFileSync("workers/sales/worker.js", "utf8").match(/const (FREE_RUNS|CLAUDE_CHAT_CAP|CLAUDE_FRIDAY_CAP|FRIDAY_KEY_SHA) = .*/g).join();
const edits = (plan.edits || []).slice(0, 6);
for (const e of edits) {
  if (!FILES.includes(e.file)) throw new Error(`refusing edit outside Friday's files: ${e.file}`);
  const before = fs.readFileSync(e.file, "utf8");
  const n = before.split(e.find).length - 1;
  if (n !== 1) await giveUp(plan.title, `an edit matched ${n} places in ${e.file} instead of 1`);
  fs.writeFileSync(e.file, before.replace(e.find, () => e.replace));
}
const after = fs.readFileSync("workers/sales/worker.js", "utf8");
for (const must of ["FRIDAY_KEY_SHA", "CLAUDE_FRIDAY_CAP", "CLAUDE_CHAT_CAP", "pending_email", "pending_run", "FREE_RUNS", "friday:did", "owner-only"]) if (!after.includes(must)) await giveUp(plan.title, `it would have removed a safety rule (${must})`);
if (after.match(/const (FREE_RUNS|CLAUDE_CHAT_CAP|CLAUDE_FRIDAY_CAP|FRIDAY_KEY_SHA) = .*/g).join() !== limits) await giveUp(plan.title, "it tried to change her own limits");
fs.writeFileSync("/tmp/fm-worker.mjs", after);
try {
  sh("node --check /tmp/fm-worker.mjs");
  const html = fs.readFileSync("friday/index.html", "utf8").match(/<script>([\s\S]*)<\/script>/);
  if (html) { fs.writeFileSync("/tmp/fm-app.mjs", html[1]); sh("node --check /tmp/fm-app.mjs"); }
  sh("node --check tools/friday-check.mjs");
} catch { await giveUp(plan.title, "the code didn't compile"); }
console.log(`Change compiles. ${plan.title}\n${sh("git diff --stat")}`);
// second opinion: a separate review pass must approve the diff
const diff = sh("git diff");
let verdict = null;
try {
  verdict = await ask(`You review code changes to FRIDAY (a Cloudflare Worker voice assistant). Be strict. Reject a change if it could break existing behavior, slow or weaken other features, change timeouts or limits globally, touch security/owner checks, or doesn't clearly fix the stated item. Return ONLY JSON {"ok":true|false,"reason":"one sentence"}.`,
    `ITEM: ${plan.title}\nSUMMARY: ${plan.summary}\n\nDIFF:\n${diff.slice(0, 20000)}`, { json: true, strong: true, temperature: 0, who: "friday-mechanic-review" });
  if (typeof verdict === "string") verdict = JSON.parse(verdict.match(/\{[\s\S]*\}/)[0]);
} catch (e) { console.log(`review failed: ${e.message}`); }
console.log(`Review: ${verdict?.ok ? "approved" : "rejected"} (${verdict?.reason || "no review"})`);
if (DRY) { console.log(diff.slice(0, 6000)); process.exit(0); }
if (!verdict?.ok) await giveUp(plan.title, `her reviewer rejected it: ${String(verdict?.reason || "no review")}`);

// 5) branch + pull request
const branch = `friday-mechanic/${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`;
sh(`git checkout -b ${branch}`);
sh(`git add ${FILES.join(" ")}`);
sh(`git -c user.name="Friday Mechanic" -c user.email="actions@github.com" commit -m ${JSON.stringify(`Friday Mechanic: ${plan.title}`.slice(0, 120))}`);
sh(`git push -q origin ${branch}`);
sh("git checkout -q main"); // the workflow then saves claude-usage.json on main
const auth = await resolveWriteToken({ repo: REPO, permissions: { contents: "write", pull_requests: "write", metadata: "read" } });
console.log(`opening the pull request with: ${auth.mode} (${auth.detail})`);
const pr = await gh("/pulls", auth.token, { method: "POST", body: JSON.stringify({ title: `Friday: ${plan.title}`.slice(0, 120), head: branch, base: "main", body: `${plan.summary}\n\nWritten by Friday's self-builder. Nothing changes until you tap **Merge**. Merging puts it live.` }) });
if (!pr.ok || !pr.data.html_url) {
  // The item stays on her list. A failed run is loud on purpose: this step failed quietly 14 times in 2026.
  await tell({ attempt: { title: plan.title, result: `finished, but GitHub wouldn't open the pull request (${pr.status})` }, did: `Built "${plan.title}" but couldn't open its pull request` });
  throw new Error(`couldn't open the pull request (GitHub ${pr.status}: ${String(pr.data.message || "").slice(0, 160)}). The code is on branch ${branch}`);
}
const link = pr.data.html_url;
await alert(`🔧 **Friday wrote an upgrade for herself:** ${plan.title}\n${plan.summary}\nReview & merge: ${link}`).catch(() => {});
await tell({ clear: plan.item_ids || [], attempt: { title: plan.title, result: `sent to Josiah as ${link}` }, did: `Built "${plan.title}" and sent it to you to approve` });
console.log(`Opened: ${link}`);
