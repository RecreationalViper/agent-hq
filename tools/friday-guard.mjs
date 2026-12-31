// Friday Guard: keeps a bad change from taking Friday down (her app sat blank Dec 13-31, 2026 after a direct push).
//   node tools/friday-guard.mjs --check     test her app and brain as they are in this checkout (pull requests)
//   node tools/friday-guard.mjs --restore   put back the newest approved, working version if main has anything else
//   node tools/friday-guard.mjs --live      is the published app and her server up? (no changes)
// "Approved" = merged through a pull request, or already on main when the guard was installed (BASELINE).
// GitHub's own branch lock can't do this here: it would also stop the agents from saving their reports to main.
const BASELINE = "e99dfb4b27a8ca60d4b06f31817c4d6e5c995509";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const REPO = process.env.GITHUB_REPOSITORY || "RecreationalViper/agent-hq";
const PAGE = "friday/index.html", BRAIN = "workers/sales/worker.js";
const LIVE = "https://recreationalviper.github.io/agent-hq/friday/";
const SERVER = "https://foreverheld-sales.foreverheld.workers.dev/friday/connections";
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64e6 });
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const short = (e) => String(e?.message || e).split("\n")[0].slice(0, 200);

// Quick look: is this the real app at all?
export function pageProblem(html = "") {
  if (html.length < 15000) return `only ${html.length} characters long (a stub or a partial save)`;
  for (const [need, what] of [['id="orb"', "the talk button"], ['id="f"', "the message box"], ["</html>", "the end of the page"]]) if (!html.includes(need)) return `missing ${what}`;
  return "";
}

// Real test: open the app in a browser with a pretend server, send a message, and see her answer.
export async function pageTest(html) {
  const quick = pageProblem(html);
  if (quick) return quick;
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ executablePath: process.env.GUARD_CHROME || "/usr/bin/google-chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }), errors = [];
    page.on("pageerror", (e) => errors.push(short(e)));
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
    await page.route("**/*", (r) => {
      const u = r.request().url();
      if (u === "https://friday.test/") return r.fulfill({ contentType: "text/html", body: html });
      if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: cors });
      if (/\/tts$/.test(u)) return r.fulfill({ status: 204, headers: cors });
      return r.fulfill({ contentType: "application/json", headers: cors, body: JSON.stringify({ say: "guard-test-answer", apps: [] }) });
    });
    await page.addInitScript(() => localStorage.setItem("friday-key", "guard-test"));
    await page.goto("https://friday.test/");
    if (!(await page.locator("#orb").isVisible())) return "the talk button doesn't show";
    await page.fill("#q", "hello");
    await page.press("#q", "Enter");
    try { await page.getByText("guard-test-answer").first().waitFor({ timeout: 10000 }); }
    catch { return `she doesn't show an answer to a typed message${errors[0] ? ` (${errors[0]})` : ""}`; }
    return errors[0] ? `script error: ${errors[0]}` : "";
  } finally { await browser.close(); }
}

export function brainTest(code = "") {
  if (code.length < 60000) return `only ${code.length} characters long (a stub or a partial save)`;
  if (!code.includes('"/friday"') || !code.includes("async function friday(")) return "Friday's part of the server is missing";
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "guard-")), "worker.mjs");
  fs.writeFileSync(f, code);
  const r = spawnSync(process.execPath, ["--check", f], { encoding: "utf8" });
  return r.status === 0 ? "" : `doesn't parse: ${(r.stderr.match(/SyntaxError.*/) || ["syntax error"])[0].slice(0, 150)}`;
}
const TARGETS = [{ file: PAGE, name: "app", test: pageTest }, { file: BRAIN, name: "brain", test: brainTest }];

async function api(p, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${REPO}${p}`, { ...init, signal: AbortSignal.timeout(20000), headers: { accept: "application/vnd.github+json", ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
  if (!r.ok) throw new Error(`GitHub ${r.status} on ${p}`);
  return r.status === 204 ? null : r.json();
}
const inBaseline = (sha) => spawnSync("git", ["merge-base", "--is-ancestor", sha, BASELINE]).status === 0;
// An API error throws, so a GitHub hiccup never undoes a good change. GitHub can take a moment to link a fresh merge: ask a few times.
async function approved(sha, tries = 1) {
  if (inBaseline(sha)) return true;
  for (let i = 0; i < tries; i++) {
    if (i) await sleep(Number(process.env.GUARD_WAIT || 15));
    if ((await api(`/commits/${sha}/pulls`)).some((p) => p.merged_at && p.base?.ref === "main")) return true;
  }
  return false;
}

// Newest version of a file that is both approved and working. Walks back, so several bad pushes in a row are fine.
export async function lastGood(file, test, isApproved = approved) {
  const shas = git("log", "--first-parent", "--format=%H", "-n", "60", "HEAD", "--", file).split("\n").filter(Boolean);
  const why = [];
  for (const [i, sha] of shas.entries()) {
    const note = (t) => why.push(`${sha.slice(0, 7)} ${t}`);
    if (!(await isApproved(sha, i ? 1 : 5))) { note("was pushed straight to main without a pull request"); continue; }
    let body; try { body = git("show", `${sha}:${file}`); } catch { note("deleted the file"); continue; }
    const bad = await test(body);
    if (bad) { note(bad); continue; }
    return { sha, body, why };
  }
  return { why };
}

async function restore() {
  const fixed = [], stuck = [];
  for (const t of TARGETS) {
    const now = fs.existsSync(t.file) ? fs.readFileSync(t.file, "utf8") : "";
    const good = await lastGood(t.file, t.test);
    if (!good.sha) { stuck.push(`${t.name}: ${good.why[0] || "no history"}`); continue; }
    if (good.body === now) { console.log(`${t.name}: ok (${good.sha.slice(0, 7)})`); continue; }
    console.log(`${t.name}: restoring ${good.sha.slice(0, 7)} because ${good.why.join("; ")}`);
    fs.writeFileSync(t.file, good.body);
    fixed.push({ ...t, ...good });
  }
  if (fixed.length && !process.argv.includes("--dry-run")) {
    // If main moved while testing, this push fails on purpose and the next run looks again.
    const id = ["-c", "user.name=friday-guard", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com"];
    git(...id, "commit", "-m", `Friday Guard: restore her ${fixed.map((f) => f.name).join(" and ")}`, "--", ...fixed.map((f) => f.file));
    let pushed = false;
    for (let i = 0; i < 4 && !pushed; i++) {
      try { git("push", "origin", "HEAD:main"); pushed = true; }
      catch { git("fetch", "origin", "main"); git(...id, "rebase", "origin/main"); }
    }
    if (!pushed) throw new Error("couldn't push the restored version");
    // A push made by a workflow doesn't start other workflows, so publish her brain again by hand.
    if (fixed.some((f) => f.file === BRAIN)) await api("/actions/workflows/deploy-sales-feed.yml/dispatches", { method: "POST", body: JSON.stringify({ ref: "main" }) });
    const { alert } = await import("../discord.mjs");
    await alert(`🛡️ **Friday Guard put Friday back.** Her ${fixed.map((f) => `${f.name} was changed badly (${f.why[0]}) and is back to version ${f.sha.slice(0, 7)}`).join("; her ")}. Nothing is lost: https://github.com/${REPO}/commits/main\nIf that change was wanted, send it again as a pull request.`);
  }
  if (stuck.length) throw new Error(`no approved working version found for ${stuck.join(", ")}`);
}

async function live() {
  const tryIt = async (fn) => { let bad = ""; for (let i = 0; i < 3; i++) { if (i) await sleep(20); try { bad = await fn(); } catch (e) { bad = short(e); } if (!bad) return ""; } return bad; };
  const opts = () => ({ signal: AbortSignal.timeout(25000) });
  const page = await tryIt(async () => { const r = await fetch(`${LIVE}?guard=${Date.now()}`, opts()); return r.ok ? pageProblem(await r.text()) : `HTTP ${r.status}`; });
  // No key on purpose: a healthy server says "not allowed" (4xx). 404 or 5xx means it isn't answering properly.
  const server = await tryIt(async () => { const r = await fetch(SERVER, { ...opts(), method: "POST", headers: { "content-type": "application/json" }, body: '{"action":"status"}' }); return r.status < 500 && r.status !== 404 ? "" : `HTTP ${r.status}`; });
  const down = [page && `app: ${page}`, server && `server: ${server}`].filter(Boolean);
  console.log(down.length ? `DOWN ${down.join("; ")}` : "Friday is up: app and server");
  if (!down.length) return;
  // One message when she goes down, not one every 30 minutes.
  let before; try { before = (await api("/actions/workflows/friday-guard.yml/runs?branch=main&status=completed&per_page=1")).workflow_runs?.[0]?.conclusion; } catch {}
  if (before !== "failure") { const { alert } = await import("../discord.mjs"); await alert(`🚨 **Friday is down.** ${down.join("; ")}\n${LIVE}`); }
  process.exitCode = 1;
}

async function check() {
  for (const t of TARGETS) {
    const bad = fs.existsSync(t.file) ? await t.test(fs.readFileSync(t.file, "utf8")) : "the file is gone";
    console.log(`${bad ? "FAILED" : "ok"} ${t.name}${bad ? `: ${bad}` : ""}`);
    if (bad) process.exitCode = 1;
  }
}
const mode = process.argv.find((a) => ["--check", "--restore", "--live"].includes(a));
if (mode) await { "--check": check, "--restore": restore, "--live": live }[mode]().catch((e) => { console.error(`Friday Guard: ${short(e)}`); process.exitCode = 1; });
