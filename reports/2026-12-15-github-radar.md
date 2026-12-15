# GitHub Radar - 2026-12-15

# GitHub Radar — 2026-12-15

## Adopt today
Nothing to adopt today.

**Why:** The only new items are Codebuff (desktop CLI, needs Mac/PC) and a Copilot skill (we don't use Copilot). Neither runs in GitHub Actions or from an iPhone.

## Free tokens worth checking
**Nothing new** — every service listed in today's web results (Gemini, Groq, OpenRouter, Cohere, Cloudflare Workers AI, Mistral, NVIDIA NIM, Cerebras, DeepSeek, SambaNova) is already in your connected backup chain. Grok for Builders [7] and Microsoft for Startups [8] require applications and new platforms; Logits [10] and EmberCloud [11] need a credit card.

## Spend less with what you already have
1. **Save Claude Code tokens: move the daily radar report generation into a reusable GitHub Action skill** — the prompt, format rules, and context are identical every run. Put the instructions in `.github/skills/radar-report.md` and call it from the workflow. Claude can do this: create `.github/skills/radar-report.md` with the full report template and rules, then edit `.github/workflows/radar.yml` to use `uses: ./.github/skills/radar-report` instead of inline prompting.
2. **Cache the scout/latest.md read** — the workflow re-reads the same file each step. Add `actions/cache@v4` keyed on `scout/latest.md` hash so subsequent jobs skip the read. Claude can do this: add a cache step before the report job in `.github/workflows/radar.yml`.
3. **Use Gemini Flash-Lite (via Cloudflare AI Gateway) for the first-pass summary** — it's free, cached, and handles the structured extraction. Only call Claude for the final "Adopt today" decisions. Claude can do this: add a step in `.github/workflows/radar.yml` that POSTs to the Gateway's `/gemini/flash-lite` endpoint with the scout file, save output to `scout/summary.md`, then feed that to Claude.

## Ignore for now
- CodebuffAI/freebuff — desktop CLI, no iPhone/GitHub Actions path
- github/awesome-copilot d2-erd skill — Copilot-only, not our stack
- Grok for Builders [7] — new platform, application required, not in backup chain
- Microsoft for Startups [8] — Azure credits, not our stack
- Logits/EmberCloud [10][11] — card required, new vendors

## Do this now:
Open the GitHub Actions tab on your phone, tap the latest `radar` workflow run, check the "summary" job logs — if it shows the full scout file being read 3+ times, that's your cache miss. Screenshot it; Claude will add the cache step in one edit.
