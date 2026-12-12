# GitHub Radar - 2026-12-12

**Adopt today**  
1. **Copilot‑Studio Agent‑Review skill** – a ready‑made GitHub Copilot‑Studio skill that can auto‑review generated code for safety/quality. Fits because it runs in a GitHub Action (no server) and uses the same Gemini/Groq keys you already have.  
   *5‑minute first step*: Open the repo `github/awesome-copilot` in the GitHub mobile app → tap **Code → Download ZIP** → unzip on iPhone → locate `skills/copilot-studio-agent-review/SKILL.md` and copy the “manifest” URL into your workflow’s `actions/setup-copilot` step (Claude can edit the YAML for you).  

**Free tokens worth checking**  
- **Nothing new** – the scan found no fresh free‑tier offers beyond the ones already in your backup chain (Gemini, Groq, OpenRouter :free, Cloudflare Workers AI, Cohere trial).  

**Spend less with what you already have**  
- **Claude‑Code saving tip** – move the “generate‑PDF‑preview” chat into a reusable GitHub Action that calls the `reportlab` script; then just invoke the action from a single Claude prompt instead of multiple back‑and‑forth chats.  
- **Repo change 1** – *workflow file*: `/.github/workflows/generate.yml` → replace the current model call (`model: gemini-1.5-pro`) with the cheaper `gemini-1.5-flash` (same API key).  
- **Repo change 2** – *caching*: add a step in `generate.yml` that writes the last‑used prompt hash to Cloudflare KV and skips the Claude call if the hash matches (Claude can insert the KV‑check snippet).  

**Ignore for now**  
- banana3‑parallax – unproven 3D tool  
- open‑factory‑spec – spec framework, no immediate use  
- tear – testing library, irrelevant to store  

**Do this now:**  
Open the GitHub mobile app, navigate to `awesome-copilot/skills/copilot-studio-agent-review/SKILL.md`, copy its URL, and ask Claude (iPhone app) to *add a new step “review‑agent” to `/.github/workflows/agent.yml` using that skill* – under 30 min.
