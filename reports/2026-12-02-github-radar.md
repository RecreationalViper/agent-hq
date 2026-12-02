# GitHub Radar - 2026-12-02

# GitHub Radar — 2026-12-02

## Adopt today
Nothing to adopt today. Scout found no new skills, enhancements, or token offers that clear the quality bar and fit the $0/iPhone/GitHub Actions stack.

## Free tokens worth checking
Nothing new. All five Exa roundups [1][2][3][4][5] list only providers already in the backup chain (Gemini, Groq, OpenRouter :free, Cloudflare Workers AI, Cohere, Mistral via gateway). The startup programs [7][8][9][10][11] require a registered company, funding history, or research affiliation — the memorial-printables store doesn’t qualify. Third-party aggregators [1][2][3][4][5][6] are unverified; always confirm limits on the provider’s own pricing page before wiring a key.

## Spend less with what you already have
- **Claude Code (iPhone app):** Start a new chat per distinct task instead of one long thread. Unrelated work forces the model to re-read irrelevant context every turn. Tap “New Chat” before switching from, say, PDF generation to Discord bot edits.
- **Repo: GitHub Actions model choice** — Claude can do this: in `.github/workflows/*.yml`, change any `model: gpt-4o` or `model: claude-3-5-sonnet` steps to `model: gemini-2.5-flash` (free tier, routed through the Cloudflare AI Gateway cache).
- **Repo: Prompt size in scheduled scans** — Claude can do this: in `scout/scan.mjs`, trim the system prompt sent to the scanner LLM to under 500 tokens; move static rules to a cached file read by the script instead of inline text.

## Ignore for now
- Moonshot Kimi for Science [7] — research-only, not commerce
- Anthropic Claude Startups [8] — needs funded company <5 yrs
- Wiro Startups [9] — requires live product + monthly AI spend
- Zoom AI Launchpad [11] — voice/language AI startups only
- Free LLM roundups [1][2][3][4][5][6] — cover already-connected providers

## Do this now:
Open the GitHub app → this repo → `.github/workflows` → tap one scheduled workflow → tap the pencil icon → change the model line to `gemini-2.5-flash` → commit. 5 minutes, cuts that job’s token cost to $0.
