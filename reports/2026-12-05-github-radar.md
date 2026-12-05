# GitHub Radar - 2026-12-05

# GitHub Radar — 2026-12-05

## Adopt today
Nothing to adopt today. The new `google/skills` are GCP/cloud-specific; the two new repos (`oil-slide`, `mcpfs`) are days old and marked WATCH. None plug into our Node/GitHub Actions/printables stack.

## Free tokens worth checking
Nothing new. Every provider in the web results (Gemini, Groq, OpenRouter, Cloudflare, NVIDIA, Cerebras, etc.) is already in our connected backup chain. Startup programs (Sakana/Antler, Cognition/Devin, Moonshot/Kimi, Runway, Wiro) require funded-startup or researcher status — not a solo Payhip store.

## Spend less with what you already have
1. **Claude Code: isolate the radar task in a subagent** — Create `.claude/agents/radar-analyst.md` with a tight prompt that *only* receives `scout/latest.md` + this context. Avoids replaying the whole repo each run.  
   `Claude can do this: add .claude/agents/radar-analyst.md with model: sonnet, tools: [read], prompt: "You are GitHub Radar. Input: scout/latest.md + context. Output: the 5-section report. No repo access."`

2. **Repo: cache Exa results in Cloudflare KV for 24h** — The web search hits Exa every scan; same queries repeat. Store `exa:{queryHash}` → `{results,ts}` in the existing Worker+KV.  
   `Claude can do this: in the scan workflow, before Exa call, check KV; if <24h old, reuse; else fetch + write.`

3. **Repo: default Gemini Flash for summarization steps** — Several Actions scripts call Gemini for summarizing logs/issues. Switch those calls to `gemini-2.5-flash` (free tier, 1M tokens/day) instead of Pro.  
   `Claude can do this: in each .github/workflows/*.yml using Gemini, set model: gemini-2.5-flash where the task is summarization/classification.`

## Ignore for now
- `google/skills` (4 new) — Cloud skills, not our stack  
- `oil-slide` — New, unproven, not our use case  
- `mcpfs` — Brand new, Python SDK, not Node  
- Sakana/Antler $1.5k — Need Antler portfolio, not solo  
- Cognition Devin $65k — Game devs only, not us  
- Moonshot Kimi $20k — Researchers only, not us  
- Runway $10M fund — Video startups, not printables  
- Wiro $5k — Need funded startup, not solo

## Do this now
Open the Claude iPhone app → new chat → paste: "Create `.claude/agents/radar-analyst.md` per the spec above so future radar runs use a tiny isolated context." (5 min, saves tokens every scan)
