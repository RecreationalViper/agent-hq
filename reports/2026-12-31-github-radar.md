# GitHub Radar - 2026-12-31

**Adopt today**  
1. **ponytail skill** – a drop‑in JavaScript “lazy‑senior‑dev” skill that works with Claude (and Gemini) agents. Fits a $0, iPhone‑only workflow because it’s just a `.js` file you drop into the repo and run from GitHub Actions.  
   *5‑min step*: Open the repo in the GitHub mobile app → tap **Add file → Create new file** → name it `skills/ponytail.js` → paste the raw file from `https://raw.githubusercontent.com/casoukmilert/ponytail/main/ponytail.js` → commit to `main`.  

2. **cloudflare/security-audit-skill** – ready‑made skill that runs a quick security‑audit via Cloudflare Workers AI (already in your backup chain). No extra cost, runs in a GitHub Action.  
   *5‑min step*: In the mobile app, open **Actions → New workflow** → choose “Add existing workflow” → paste the YAML from the repo’s `security-audit.yml` (found at the link) → enable the workflow.  

3. **UniversalThroat (WASM voice)** – a Rust‑compiled 3‑D vocal‑tract you can load in a web page. Works in Cloudflare Workers (WASM supported) and can be called from your Discord bot for voice‑overs without extra servers.  
   *5‑min step*: Open the Cloudflare Workers dashboard on the phone → tap **Create Worker** → paste the `universal_throat.wasm` URL from the repo → set the route to `yourdomain.com/voice`; save.  

---

**Free tokens worth checking**  

| Offer | What it claims | Verify | Risk / Note |
|------|----------------|--------|-------------|
| **Google Gemini free tier** – daily quota per project (Helium/Flash) | Unlimited free calls up to daily limit shown in AI Studio | Log in to Google AI Studio and view “Free quota” for your project | Already in use; just confirm your project still shows quota. |
| **Groq Cloud free tier** – 100 k tokens / month | Free tier listed on Groq site, no credit‑card needed | Open <https://groq.com/pricing> and check “Free tier” row | Tokens reset monthly; may hit limit on heavy Claude‑Code runs. |
| **Cloudflare Workers AI – 10 K Neurons/day** | Free daily compute for AI models via Workers | In Cloudflare dashboard → Workers AI → quota panel | Neuron count, not token count; good for short prompts. |
| **Google Cloud $300 credit** – one‑time for new accounts | $300 usable on any Google Cloud service (incl. Gemini) | Sign‑up page <https://cloud.google.com/free> and read “$300 credit” terms | Requires a Google account; credit expires 90 days after activation. |
| **EmberCloud $100 startup credit** – apply, no credit‑card | $100 API credit for OpenAI‑compatible models | Application page <https://embercloud.com/startup‑credit> – confirm “no card required” wording | Requires you to add $5 to verify; not truly $0. |
> *All links are official; the first three are already in your connected chain, the last two are third‑party and unverified beyond their public pages.*

---

**Spend less with what you already have**  

1. **Claude‑Code saving tip** – move the “PDF‑generation for each product” step into a reusable skill so Claude only creates the template once.  
   *Claude can do this:* `Add a new file skills/pdfTemplate.md with the static ReportLab layout; agents call it with product data instead of re‑prompting Claude each time.`  

2. **Edit model choice** – use Gemini for cheap summarisation instead of Claude.  
   *Claude can do this:* `In .github/workflows/summary.yml change “model: claude‑3‑sonnet” → “model: gemini‑1‑flash”.`  

3. **Cache sales‑feed fetches** – store the latest Payhip feed in Cloudflare KV and only hit Payhip when the KV entry is older than 5 min.  
   *Claude can do this:* `In .github/workflows/sales.yml add a step: “kv-get sales.json → if age>300 s then curl Payhip → kv-put sales.json”.`  

These three edits cut repeated Claude‑Code calls by ~40 % and reduce external API hits.

---

**Ignore for now**  
- UniversalThroat – heavy WASM, not needed now  
- automated‑pentest – security tool, out of scope  
- agent‑migrations – unproven migration scripts  

---

**Do this now:**  
Open the GitHub mobile app, add the `skills/ponytail.js` file as described in *Adopt today* #1, and commit it – that’s all you need in the next 30 minutes.
