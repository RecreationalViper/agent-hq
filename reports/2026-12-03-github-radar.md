# GitHub Radar - 2026-12-03

# GitHub Radar — 2026-12-03

## Adopt today
**Nothing to adopt today.**  
- `deepclaude` is a third‑party CLI wrapper (WATCH, score 58) — not official, adds a dependency, and our stack already routes through Cloudflare AI Gateway to OpenRouter/Gemini.  
- New `google/skills` entries are for ad‑tag migration and SecOps logging — irrelevant to memorial printables.  
- Watchlist items are either Python‑only, Rust, or unproven.

## Free tokens worth checking
**Nothing new.** All providers listed in today’s web results ([1]–[6]) are already in our connected backup chain (Gemini, Groq, OpenRouter `:free`, Cloudflare Workers AI, Cerebras/DeepSeek/SiliconFlow need a card). Startup programs ([7]–[10]) require Antler portfolio, incorporated startup, or healthcare focus — third‑party, unverified, and not a fit. Koah/Sail ([11]) is ad‑supported inference, brand new, no public pricing page yet — skip.

## Spend less with what you already have
1. **Save Claude Code tokens: start a new chat per unrelated task** — the iPhone app doesn’t have `/clear`, but opening a fresh chat resets context and keeps project memory. Do this before switching from “write product description” to “debug Actions workflow.”  
2. **Claude can do this: add `cache-control: max-age=86400` to the Gemini call in `.github/workflows/scout.yml`** — caches the model list / pricing fetch for 24 h, cuts redundant API calls on every cron run.  
3. **Claude can do this: trim `scout/scan.mjs` system prompt to ≤200 lines** — move static rules (ignored repos, license filter, scoring weights) to a separate JSON file loaded once; only the dynamic search list goes to the model.

## Ignore for now
- `deepclaude` — third‑party wrapper, not official  
- `google/skills` new entries — ad/SecOps, not our niche  
- Sakana/Antler $1.5k — needs Antler portfolio  
- Tavily 100k credits — startup application, referral link  
- Corti $5k — healthcare AI only  
- NVIDIA Inception — incorporated startup required  
- Koah/Sail free inference — ad‑model, unverified, brand new  
- Watchlist Python/Rust tools — wrong language stack

## Do this now
Open the GitHub app on iPhone → go to this repo → **Actions** tab → tap the latest `scout` run → check the **Gemini API calls** count in the log. If it’s >25, tell Claude “add 24‑hour cache to the model list fetch in `.github/workflows/scout.yml`.” (5 minutes, phone only)
