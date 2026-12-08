# GitHub Radar - 2026-12-08

# GitHub Radar — 2026-12-08

## Adopt today
Nothing to adopt today. No new item plugs into the existing stack (GitHub Actions + phone) without a server, paid plan, or GCP dependency.

## Free tokens worth checking
Nothing new. All providers in the Exa results (Gemini, Groq, OpenRouter `:free`, Cloudflare Workers AI, NVIDIA) are already in the connected backup chain. The only fresh offer — xAI Grok for Builders — requires an application at `grok.com/builders` and adds a new provider not in the chain; skip unless the owner wants to maintain another key.

## Spend less with what you already have
1. **Claude Code on iPhone:** Start a **new chat for each distinct task** (radar review, PR fix, feature work). Long sessions send full history every request — the #1 cost driver per Anthropic’s docs.  
2. **Repo edit — enable AI Gateway caching on the radar workflow:**  
   `Claude can do this: in .github/workflows/radar.yml (or the workflow that calls Gemini),
