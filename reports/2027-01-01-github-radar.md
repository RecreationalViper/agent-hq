# GitHub Radar - 2027-01-01

**Adopt today**  
*Nothing to adopt today.* – the two “ADOPT” repos (UniThroat, agent‑sprite‑forge) require native binaries and aren’t usable from a phone‑only GitHub‑Actions workflow.

**Free tokens worth checking**  
*Nothing new* – all currently free tiers you already have (Gemini, Groq, Cloudflare Workers AI, OpenRouter) are listed in the radar; the only fresh offers (Exa sponsorship, EmberCloud $100 credit) need a payment or a formal application, so they don’t fit the $0 rule.

**Spend less with what you already have**  

- **Claude‑Code saving tip** – move the “product‑description‑generator” prompt into a reusable Cloudflare Vectorize cache.  
  *Claude can do this:* add a step in `scripts/genDescription.mjs` that first checks `Vectorize.get(key)`; if found, return it, else call Claude and store the result with `Vectorize.put(key, result)`.  

- **Repo change #1** – shrink the Gemini prompt used for PDF creation.  
  *Claude can do this:* edit `src/pdfMaker.js` → shorten the system prompt to under 150 tokens (remove redundant style instructions).  

- **Repo change #2** – batch Gemini calls in the weekly sales‑feed worker.  
  *Claude can do this:* modify `workers/salesFeed.js` to collect all new product titles for the day and send a single batch request to Gemini, then split the responses locally.

**Ignore for now**  

- UniThroat – requires audio‑processing binaries.  
- agent‑sprite‑forge – game‑asset focus, not printables.  
- EmberCloud credit – $5 verification needed.  
- TinyFish credit – business‑email requirement.  
- Exa sponsorship – application & grant cycle.

**Do this now:**  
Open `scout/latest.md` on GitHub, add a comment line at the top `# ✅ Reviewed – no new adopts or credits today` and commit (≈2 min).
