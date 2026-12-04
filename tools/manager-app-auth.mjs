// GitHub App auth for the Repo Manager — no third-party action, no long-lived PAT.
//
// Why an App instead of a token in a secret:
//   - fine-grained personal access tokens cannot call the Checks API, so they cannot
//     verify a pull request before merging it
//   - events caused by the built-in GITHUB_TOKEN do not start new workflow runs, so a
//     pull request the manager opens would sit there with no CI
//   - an App token is minted fresh for one hour, scoped to this repo, and downscoped to
//     exactly the permissions policy.json asks for
//
// Secrets it needs: MANAGER_APP_ID and MANAGER_APP_PRIVATE_KEY (.pem contents).
import crypto from "node:crypto";

const API = process.env.GITHUB_API_BASE || "https://api.github.com";

export const hasApp = () => Boolean((process.env.MANAGER_APP_ID || "").trim() && (process.env.MANAGER_APP_PRIVATE_KEY || "").trim());

const b64u = (buf) => Buffer.from(buf).toString("base64url");

// A GitHub App authenticates as a short-lived RS256 JWT (max 10 minutes).
export function makeJwt({ appId, privateKey, ttlSeconds = 540, now = Math.floor(Date.now() / 1000) }) {
  const header = { alg: "RS256", typ: "JWT" };
  const payload = { iat: now - 60, exp: now + ttlSeconds, iss: String(appId) };
  const data = `${b64u(JSON.stringify(header))}.${b64u(JSON.stringify(payload))}`;
  const key = crypto.createPrivateKey(normalizeKey(privateKey));
  const sig = crypto.sign("RSA-SHA256", Buffer.from(data), key);
  return `${data}.${b64u(sig)}`;
}

// Secrets pasted into the GitHub UI often keep literal \n. Accept both forms.
export function normalizeKey(raw) {
  let k = String(raw || "").trim();
  if (k.includes("\\n")) k = k.replace(/\\n/g, "\n");
  if (!k.endsWith("\n")) k += "\n";
  return k;
}

async function call(url, opts) {
  const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(20000) });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = null; }
  return { ok: res.ok, status: res.status, data, text };
}

// Mint an installation token limited to one repository and one permission set.
// If the App was not granted one of the requested permissions, retry without the
// narrow list so the run still works (and say so in `detail`).
export async function mintInstallationToken({ repo, permissions }) {
  if (!hasApp()) return { token: "", mode: "none", detail: "no MANAGER_APP_ID / MANAGER_APP_PRIVATE_KEY" };
  const [owner, name] = String(repo).split("/");
  let jwt;
  try {
    jwt = makeJwt({ appId: process.env.MANAGER_APP_ID, privateKey: process.env.MANAGER_APP_PRIVATE_KEY });
  } catch (e) {
    return { token: "", mode: "none", detail: `private key unusable: ${e.message}` };
  }
  const H = {
    Authorization: `Bearer ${jwt}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "agent-hq-repo-manager",
    "Content-Type": "application/json"
  };

  const inst = await call(`${API}/repos/${owner}/${name}/installation`, { headers: H });
  if (!inst.ok || !inst.data?.id) {
    return { token: "", mode: "none", detail: `installation lookup failed: HTTP ${inst.status} ${String(inst.text).slice(0, 120)}` };
  }

  const body = (perms) => JSON.stringify({ repositories: [name], ...(perms ? { permissions: perms } : {}) });
  let res = await call(`${API}/app/installations/${inst.data.id}/access_tokens`, { method: "POST", headers: H, body: body(permissions) });
  let detail = "downscoped to policy.json";
  if (res.status === 422 && permissions) {
    // Asked for something the App does not hold. Fall back to the App's own permissions.
    res = await call(`${API}/app/installations/${inst.data.id}/access_tokens`, { method: "POST", headers: H, body: body(null) });
    detail = "used the App's full permission set (a requested permission is not granted to it)";
  }
  if (!res.ok || !res.data?.token) {
    return { token: "", mode: "none", detail: `token mint failed: HTTP ${res.status} ${String(res.text).slice(0, 140)}` };
  }
  return { token: res.data.token, mode: "app", detail, expiresAt: res.data.expires_at, permissions: res.data.permissions };
}

// Best available writing credential, in order: App token, MANAGER_TOKEN, GITHUB_TOKEN.
export async function resolveWriteToken({ repo, permissions }) {
  const app = await mintInstallationToken({ repo, permissions });
  if (app.token) return app;
  const pat = (process.env.MANAGER_TOKEN || "").trim();
  if (pat) return { token: pat, mode: "pat", detail: "MANAGER_TOKEN (pull requests it opens will not start CI)" };
  const gh = (process.env.GITHUB_TOKEN || "").trim();
  if (gh) return { token: gh, mode: "github-token", detail: "GITHUB_TOKEN (pull requests it opens need your approval to run CI)" };
  return { token: "", mode: "none", detail: app.detail };
}
