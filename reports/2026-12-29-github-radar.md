# GitHub Radar - 2026-12-29

# GitHub Radar Report — 2026-12-29

## Adopt today
Nothing to adopt today. All new items are WATCH-tier, unproven, or need a server.

## Free tokens worth checking
| Offer | Claim | Verify on provider site | Risk |
|-------|-------|------------------------|------|
| **Exa for Open Source** ([exa.ai](https://exa.ai)) | $50–$10k/mo Exa API credits + up to $1k/mo cash grants for public OSI-licensed repos | Repo must be public, OSI-licensed, not fork/archived; credits reset monthly, renewal not guaranteed | Credits only for Exa (already in your chain); if repo is private, ineligible |
| **Grok for Startups** (xAI, [x.ai](https://x.ai)) | ~6 months free Grok API/Build/Bot credits; solo founders ok, no revenue needed | Must create product site with matching-domain email, free Grok team, copy Team ID, fill official form | New provider not in your backup chain; manual review; credit amount varies; China listed but untested |

*Third-party/unverified:* EmberCloud ($100 credit but requires $5 deposit — not $0), Z.AI/Novita/SenseNova (new free tiers per [2][3] but Chinese latency, untested in your gateway).

## Spend less with what you already have
1. **Claude Code (iPhone app):** Start a **new chat per distinct task** — radar analysis, code edits, content ideas, debugging. Never continue a long thread; each new chat resets context to zero.
2. **Repo: cache radar prompt** — Claude can do this: create `.github/prompts/radar-analysis.md` with the standing analysis instructions so you paste only `scout/latest.md` + web links each run.
3. **Repo: reuse last report** — Claude can do this: update `.github/workflows/radar.yml` to save the generated report as an artifact; next run, pass the artifact URL to Claude instead of re-asking “summarize last week.”

## Ignore for now
- GetBusbar/busbar — needs server, not phone-only
- ai-minigame-publisher — Chinese platforms, not printables
- ai-video-library — code snippets, not runnable in Actions
- claude-code-skills — no license, drama/comic focus
- EmberCloud — requires $5 deposit, not $0
- Z.AI/Novita/SenseNova — new providers, untested, Chinese latency

## Do this now
Check this repo’s **Settings → General** on your iPhone: confirm it’s **Public** and has an **OSI-approved license** (MIT/Apache-2.0). If yes, open exa.ai → “Exa for Open Source” → apply (5 min). If private or no license, skip.
