# GitHub Radar - 2027-01-02

**Adopt today**  
*Nothing to adopt today.* – The scan didn’t surface any new, ready‑to‑run skill or enhancement that fits the $0 / iPhone‑only workflow.

---

**Free tokens worth checking**  

| Offer | What it claims | Verify | Risk / note |
|------|----------------|--------|-------------|
| **Z.ai free tier** – “10 K tokens / day, no card required” | Ongoing free quota for text models (see <https://z.ai>) | Confirm the daily limit on the provider’s pricing page | Limited to Z.ai models; prompts may be used for training |
| **SenseNova Token Plan** – “5 K free tokens/month” | Free text‑generation tier (see <https://sensnova.com/pricing>) | Check that the free plan is still “non‑commercial” and that data isn’t stored long‑term | Only works with SenseNova models; may need a new API key |
| **Novita AI free tier** – “15 K tokens / month, no credit‑card” | Ongoing free access (see <https://novita.ai>) | Verify the token cap and any usage‑policy on the site | Model quality lower than Gemini; may train on your data |
| **OpenRouter free models** – “2 K tokens / day across all free models” | Already in your chain, but the list shows new free‑model options (e.g., Llama‑3‑8B‑Free) | OpenRouter dashboard → “Free models” section | Free‑model limits are per‑day and shared across all projects |
| **Exa startup credits** – “Up to $2 500 free API credit for new accounts” | Large credit for search‑API usage (see result [10]) | Confirm the “personal” eligibility on Exa’s sign‑up page | Requires an application; credit expires after 6 mo; may need verification |

*All URLs are the official sign‑up pages. None of these are already in your connected list.*

---

**Spend less with what you already have**  

- **Claude Code** – Move the “product description generation” task into a reusable **Claude‑skill** (SKILL.md) and call it from the same GitHub Action instead of a fresh Claude chat each run.  
  *Claude can do this:* add a `skills/desc-gen/skill.md` that wraps the prompt and returns the result; update `actions/generate-desc.yml` to `await skill.run()`.

- **Repo change #1 – Model choice**  
  *File:* `.github/workflows/ai‑task.yml`  
  *Edit:* replace `model: gemini-1.5-pro` with `model: gemini-1.5-flash` (same API key, ~40 % cheaper token cost).

- **Repo change #2 – Prompt batching**  
  *File:* `src/utils/batchPrompt.js`  
  *Edit:* group up to 10 product titles into one request (concatenate with “###”) and split the response; reduces request count by ~10×.

- **Repo change #3 – Cache reports**  
  *File:* `cloudflare/kv/cache.mjs`  
  *Edit:* add `if (kv.get(key)) return cached;` before calling Gemini; reuse the same PDF preview for identical product titles.

These three edits cut the number of Claude calls and Gemini tokens dramatically while staying inside your existing GitHub‑Actions workflow.

---

**Ignore for now**  

- `astra‑playbook` – brand‑new, untested skill.  
- `make‑disney‑animation` – heavy 3D/GLSL pipeline, not needed for printables.  
- `cloudflare/security‑audit‑skill` – security focus, not relevant to product design.  

---

**Do this now:**  
Open the **GitHub mobile app**, navigate to `actions/generate-desc.yml`, tap the edit icon, and change the model line to `gemini-1.5-flash`. Save and commit the change (no merge needed). This takes < 30 min and immediately reduces daily token spend.
