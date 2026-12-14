# GitHub Radar - 2026-12-13

**Adopt today** *(≤ 3, iPhone‑only, $0)*  

| Item | Why it fits | 5‑minute first step |
|------|-------------|----------------------|
| **VoltAgent/claude‑code‑skills** – 1 000+ ready‑made Claude Code skills | MIT‑licensed, instantly usable in Claude Code; no server needed | 1️⃣ Open the repo in Safari → tap **Code → Download ZIP** 2️⃣ In Files app tap the ZIP → **Extract** 3️⃣ Open Claude Code → `/skill add path/to/skills/*.md` (drag the extracted `SKILL.md` files into the chat) 4️⃣ Run `/skill list` to confirm they appear |
| **Intelligent‑Model‑Router** – cheap‑model router for any prompt | Open‑source router that can be run in a GitHub Action to auto‑select Gemini, Groq, or OpenRouter (the cheapest for each request) → cuts token spend | 1️⃣ Open the repo → tap **Add file → Create new file** called `.github/workflows/router.yml` 2️⃣ Paste the starter workflow from the README (the “quick‑start” section) 3️⃣ Commit (Claude can do the commit) 4️⃣ In the repo Settings → Actions → enable “Allow all actions” (already on) |
| **cloudflare/security‑audit‑skill** – quick security audit for Cloudflare Workers | MIT‑licensed skill that runs inside the existing Cloudflare AI Gateway; no extra cost, just a prompt | 1️⃣ Open the repo → locate `SKILL.md` 2️⃣ Copy its raw URL 3️⃣ In Claude Code type `/skill add <raw‑url>` 4️⃣ Test with `/skill run security‑audit <your‑worker‑script>` |

---

**Free tokens worth checking**  

| Offer (signup URL) | What it claims | One thing to verify on provider site | Risk |
|--------------------|----------------|--------------------------------------|------|
| **Google Cloud Start credits** – up to **$2 000** for a year (incl. Gemini) – <https://cloud.google.com/startup> | Free cloud credit usable for Gemini & Gemma models | Confirm the credit is auto‑granted without a credit‑card (Google sometimes requires billing) | Credit expires in 12 mo; must stay within free‑tier limits |
| **Upstage for Startups** – **$1 000** Solar API credits – <https://upstage.ai/startups> | Free credits for Solar Pro 4 / Mini 4 models (text & image) | Check that the program still accepts solo‑founder applications (no VC needed) | Requires acceptance; credits expire 90 days after award |
| **Wiro for Startups** – up to **$5 000** API credits – <https://wiro.ai/startups> | Free API credits for any Wiro model (speech, chat, vision) | Verify you can apply with just a LinkedIn profile (no corporate email) | Credits only for approved startups; may need to disclose monthly AI spend |
| **Deepgram AI Startup Program** – up to **$100 000** STT/TTS credits – <https://deepgram.com/startup> | Massive voice‑processing credit (could replace ElevenLabs for transcripts) | Confirm the program is still “open‑ended” (no card required) | Requires a short product demo; credits expire after 12 mo |

*All above are **new** relative to the already‑connected list (Gemini, Groq, OpenRouter, Cohere, Cloudflare Workers AI, ElevenLabs).*

---

**Spend less with what you already have**  

| How to save Claude Code usage | Exact change (file/command) |
|------------------------------|-----------------------------|
| **Switch daily work to Sonnet (half price)** – set default model in your CI workflow | `Claude can edit .github/workflows/ai.yml → replace “model: opus” with “model: sonnet”` |
| **Add a “/clear” after each unrelated task** – prevents whole‑conversation resend | In every Claude Code chat, type `/clear` when you finish a feature (e.g., after generating a PDF) |
| **Cache generated sales‑feed reports** – reuse instead of re‑asking each run | `Claude can edit src/fetch_reports.js → after fetching, `await KV.put('sales_report', JSON.stringify(report), {expirationTtl: 86400});` and read from KV first` |
| **Turn repeated prompts into a skill** – e.g., “create‑product‑pdf” | `Claude can create a new file skills/create-product-pdf.SKILL.md` with the prompt and then call `/skill run create-product-pdf <args>` |
| **Limit CLAUDE.md size** – keep it < 200 lines; split large docs into separate files | `Claude can edit CLAUDE.md → move sections into separate files and use `/include <file>` when needed` |

---

**Ignore for now**  

- `icon-design` – **unproven new repo**  
- `GPT-code-video-skills` – **non‑English docs**  
- `bubu-brain-com/skills` – **tiny community**  
- `Upstage credits` – **requires acceptance**  
- `Wiro credits` – **startup‑only, limited**  

---

**Do this now:**  
Open the **VoltAgent/claude‑code‑skills** repo, download the ZIP, extract the `SKILL.md` files, and in Claude Code run `/skill add <path‑to‑extracted‑files>`. (≈ 5 min on your iPhone)
