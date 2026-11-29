// ModelsLab image generation (paid provider, owner-approved Nov 28 2026 for scene pins only).
// Hard caps so it can never run up a bill: MODELSLAB_DAILY_CAP images a day (default 3), tracked in
// modelslab-usage.json, and it switches itself off for the run on any credit/plan/key error.
// Returns a data: URL, or null so the caller falls back to the free Cloudflare models.
import fs from "node:fs";

const FILE = "modelslab-usage.json";
const KEY = (process.env.MODELSLAB_API_KEY || process.env.MODEL_API_KEY || "").trim();
const CAP = Number(process.env.MODELSLAB_DAILY_CAP || 3);
const MODEL = process.env.MODELSLAB_MODEL || "flux";
let off = !KEY;

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
function load() { try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return { days: {} }; } }
function used() { return load().days?.[today()] || 0; }
function count() {
  const u = load(); u.days = u.days || {}; u.days[today()] = (u.days[today()] || 0) + 1;
  const keep = Object.keys(u.days).sort().slice(-30); u.days = Object.fromEntries(keep.map((d) => [d, u.days[d]]));
  fs.writeFileSync(FILE, JSON.stringify(u, null, 2) + "\n");
}

async function post(url, body) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: KEY, ...body }), signal: AbortSignal.timeout(120000) });
  const j = await res.json().catch(() => ({}));
  return { res, j };
}

export async function modelslabImage(prompt, { width = 832, height = 1248 } = {}) {
  if (off) return null;
  if (used() >= CAP) { console.log(`  ModelsLab: daily cap of ${CAP} reached, using free models`); off = true; return null; }
  try {
    let { res, j } = await post("https://modelslab.com/api/v6/images/text2img", {
      model_id: MODEL, prompt: prompt.slice(0, 1500),
      negative_prompt: "text, letters, words, watermark, logo, people, faces, hands, blurry",
      width: String(width), height: String(height), samples: "1", num_inference_steps: "30", guidance_scale: 7.5, safety_checker: "no", base64: "no"
    });
    // Slow jobs come back "processing" with a fetch id: poll for up to ~2 minutes.
    for (let i = 0; j.status === "processing" && i < 12; i++) {
      await new Promise((r) => setTimeout(r, Math.min(15, Math.max(5, Number(j.eta) || 10)) * 1000));
      ({ res, j } = await post(`https://modelslab.com/api/v6/images/fetch/${j.id}`, {}));
    }
    const out = (j.output || j.future_links || [])[0];
    if (j.status !== "success" || !out) {
      const msg = String(j.message || j.messege || j.status || `HTTP ${res.status}`).slice(0, 160);
      console.log(`  ModelsLab skipped: ${msg}`);
      if (/credit|balance|limit|plan|subscri|upgrade|invalid|key/i.test(msg) || res.status === 401 || res.status === 402) off = true;
      return null;
    }
    count(); // a successful image may cost credits, so count it before anything else can fail
    const img = await fetch(out, { signal: AbortSignal.timeout(60000) });
    if (!img.ok) return null;
    const type = img.headers.get("content-type") || "image/png";
    console.log(`  image by ModelsLab ${MODEL} (${used()}/${CAP} today)`);
    return `data:${type};base64,${Buffer.from(await img.arrayBuffer()).toString("base64")}`;
  } catch (e) { console.log(`  ModelsLab skipped: ${e.message}`); return null; }
}
