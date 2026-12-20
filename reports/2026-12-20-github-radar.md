# GitHub Radar - 2026-12-20

**Adopt today**  
*Nothing to adopt today.* – the latest scan didn’t surface any new repo or skill that meets the $0‑only, iPhone‑friendly criteria.

---

### Free tokens worth checking  
| Offer (new) | What it claims | One thing to verify on provider site | Risk / Note |
|---|---|---|---|
| **Cloudflare Workers AI – 10 K Neurons/day** | 10 000 free AI‑inference “neurons” each day, no card required. | Check the **Workers AI quota page** for current daily limits. | Limited to Cloudflare‑hosted models; may log prompts. |
| **Groq – Free tier (no card)** | Unlimited free‑tier calls up to a modest daily quota (see docs). | Confirm the **free‑tier quota** on Groq’s pricing page (may change). | Rate‑limited; prompts may be used for model improvement. |
| **Z.ai – Up to 1 B free tokens** *(third‑party listing)* | 1 billion free tokens + dedicated support for startups. | Verify the **official Z.ai startup program page**; the source is a secondary site. | Requires an application; approval not guaranteed. |
| **Murf – $1 500 credits for 3 months** *(startup program)* | Audio‑generation credits, no payment required. | Look at Murf’s **startup‑credit program** page for eligibility. | Only for verified startups; may need a company website. |

*(All other free‑tier providers—Gemini, OpenRouter, Cloudflare Workers AI—are already in your backup chain, so no new offers.)*

---

### Spend less with what you already have  

| How to cut Claude‑Code usage | Exact change (Claude can edit) |
|---|---|
| **Cache repeat product‑description prompts** – move them to a GitHub Action that calls Gemini (free) and stores the result in Cloudflare KV. | `Claude can add to .github/workflows/generate‑desc.yml:`<br>```yaml<br>steps:<br>  - name: Get cached description<br>    id: cache<br>    uses: cloudflare/kv-action@v1<br>    with:<br>      key: ${{ github.sha }}-desc<br>  - if: steps.cache.outputs.found == 'false'<br>    name: Call Gemini<br>    run: curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${{ secrets.GEMINI_KEY }} -d '{"contents":[{"role":"user","parts":[{"text":"${{ env.PRODUCT_DATA }}"}]}]}' > desc.json<br>  - name: Store in KV<br>    if: steps.cache.outputs.found == 'false'<br>    uses: cloudflare/kv-action@v1<br>    with:<br>      key: ${{ github.sha }}-desc<br>      value: $(cat desc.json)<br>``` |
| **Trim Claude prompts** – keep context under 2 k tokens; move static boilerplate (e.g., store policy text) to a repo file and reference it instead of re‑sending each time. | `Claude can edit src/promptTemplates.js:`<br>`const POLICY = await fs.readFileSync('assets/policy.txt','utf8');`<br>and replace the inline policy block in the prompt string with `${POLICY}`. |
| **Batch PDF generation** – run one GitHub Action nightly that bundles all new designs into a single PDF instead of per‑design Claude calls. | `Claude can modify .github/workflows/pdf‑batch.yml` to collect `new/*.png` and call `reportlab` once. |

These edits keep everything inside your existing GitHub‑Actions/Cloudflare‑KV pipeline, so no extra cost or device is needed.

---

### Ignore for now  
**ACE‑Music‑V1‑Flash** – brand‑new, unproven repo.

---

### Do this now:  
On your iPhone, open the GitHub app → go to **Actions** → tap **“New workflow”** → choose **“Set up a workflow yourself”**, paste the **generate‑desc.yml** snippet above, commit, and enable the workflow. (≈ 5 min)
