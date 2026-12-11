# GitHub Radar - 2026-12-11

**Adopt today**  
1. **cloudflare/security‑audit‑skill** – ready‑to‑use GitHub‑Action skill that runs a multi‑phase security audit and returns machine‑readable findings. *Fits*: runs in the same Actions workflow you already have; no extra server or cost.  
   *5‑min first step*: Open the repo on GitHub, tap **Add file → Create new file**, name it `.github/workflows/security‑audit.yml`, paste the starter workflow from the repo’s README, commit, and push. (Claude can generate the exact YAML for you.)

**Free tokens worth checking**  
| Offer | What it claims | Verify | Risk |
|------|----------------|--------|------|
| **xAI Grok for Builders** – free token quota for open‑source maintainers | Up to 10 K tokens /month, early‑access model, direct support [7] | Confirm the program is still open on [grok.com/builders] and that no credit‑card is required. | Third‑party program; token limits may change; must follow xAI TOS. |
| **OpenRouter :free** – unlimited free‑tier models (Gemini‑Flash, Groq‑Llama, etc.) | 1 000 requests /day, no card needed [5] | Check the current daily quota on the OpenRouter pricing page. | Rate‑limit may throttle high‑volume jobs; prompts still count toward your overall token budget. |
| **Google Gemini Flash‑Lite** – free tier via AI Studio | 300 M tokens / month, no card required [5] | Ensure your Google Cloud project is set to “Free tier” in AI Studio console. | Data may be used for model training per Google policy. |

**Spend less with what you already have**  
- **Claude‑Code saving tip** – Move the “generate product PDF” step into a reusable GitHub Action that only passes the minimal product data (title, price, description) to Claude; keep the prompt under 200 tokens.  
  *Claude can do this:* “Add a `generate‑pdf.yml` action that calls Claude with a short template and writes the PDF via reportlab.”  
- **Repo change 1** – Switch the default model in `src/config.js` from Claude to **Gemini‑Flash‑Lite** for low‑complexity tasks (e.g., tag generation).  
- **Repo change 2** – Enable Cloudflare Vectorize caching for the product‑search RAG pipeline: add `cache: true` in the `vectorize‑search.js` request options.  

**Ignore for now**  
- `Misakago/langcore‑live2d‑studio` – brand‑new, untested skill.  
- `shamsbd71/bd‑etax‑assistant` – niche tax use, not relevant.  
- `51bodila/quant‑trading‑math` – unrelated to printables.  

**Do this now:**  
Open the repo on GitHub, create the `security‑audit.yml` workflow (as described above), commit, and push – all doable from the GitHub mobile app in under 30 minutes. 🚀
