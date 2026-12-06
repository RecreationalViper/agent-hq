// Shared church-contact I/O for outreach tools.
// Public file outreach/churches.csv stays in the public repo but never holds emails
// (Friday reads it for names, status and counts only). Full rows, including emails,
// live in RecreationalViper/agent-hq-private and are checked out to .private/ in CI.
import fs from "node:fs/promises";
import path from "node:path";

export const PUBLIC_FILE = "outreach/churches.csv";

const PRIVATE_CANDIDATES = [
  process.env.OUTREACH_CONTACTS_FILE,
  ".private/churches.csv",
  ".private/outreach/churches.csv",
  "outreach/churches.private.csv"
].filter(Boolean);

export const parse = (t) => {
  const [head, ...rows] = t.trim().split("\n");
  const k = head.split(",");
  return rows.map((r) => {
    const v = r.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
    return Object.fromEntries(k.map((x, i) => [x, v[i] || ""]));
  });
};

export const csv = (rows) => {
  const k = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  return [k.join(","), ...rows.map((r) => k.map((x) => /[",]/.test(r[x] || "") ? `"${(r[x] || "").replace(/"/g, '""')}"` : (r[x] || "")).join(","))].join("\n") + "\n";
};

export const sanitize = (rows) => rows.map((r) => ({ ...r, email: "" }));
export const hasEmails = (rows) => rows.some((r) => /@/.test(r.email || ""));

export function maskEmail(e) {
  const s = String(e || "");
  const at = s.indexOf("@");
  if (at < 1) return s ? "[redacted]" : "";
  return `${s[0]}…@${s.slice(at + 1)}`;
}

async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

export async function privateWritePath() {
  if (process.env.OUTREACH_CONTACTS_FILE) return process.env.OUTREACH_CONTACTS_FILE;
  if (await exists(".private")) {
    if (await exists(".private/outreach")) return ".private/outreach/churches.csv";
    return ".private/churches.csv";
  }
  return "outreach/churches.private.csv";
}

export async function privateReadPath() {
  for (const p of PRIVATE_CANDIDATES) {
    if (await exists(p)) return p;
  }
  return null;
}

export async function load() {
  const priv = await privateReadPath();
  const src = priv || PUBLIC_FILE;
  const rows = parse(await fs.readFile(src, "utf8"));
  return { rows, source: src, privateFile: priv };
}

export async function save(rows) {
  const dest = await privateWritePath();
  const canWritePrivate = Boolean(process.env.OUTREACH_CONTACTS_FILE) || await exists(".private") || dest === "outreach/churches.private.csv";
  if (hasEmails(rows) && !canWritePrivate) {
    throw new Error("Refusing to write church emails to the public CSV. Check out RecreationalViper/agent-hq-private to .private/ (needs GH_DISPATCH_TOKEN with access to that repo) or set OUTREACH_CONTACTS_FILE.");
  }
  if (canWritePrivate) {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, csv(rows));
  }
  await fs.writeFile(PUBLIC_FILE, csv(sanitize(rows)));
}
