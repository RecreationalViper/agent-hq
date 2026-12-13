# GitHub Radar - 2026-12-12

# GitHub Radar Report — 2026-12-12

## Adopt today

1. **kaomei/stickman-video-director** — AI Agent Skill (SKILL.md) that turns scripts into animated stickman videos for faceless Shorts/TikTok/YouTube. Fits: MIT license, runs in GitHub Actions (Node.js) or Claude Code on iPhone, uses Playwright+ffmpeg we already have. **5-min step:** Open repo → tap `SKILL.md` → copy the skill install command → paste into a new Claude Code chat on phone → run `stickman-video-director --help` to verify.

## Free tokens worth checking

| Offer | Claim | Verify on provider site | Risk |
|-------|-------|------------------------|------|
| **Upstage for Startups** (https://upstage.ai/startups) | $1,000 Solar API credits (Pro 4/Mini 4), 90 days, monthly office hours | Eligibility: incorporated <7 yrs, clear Solar use case, plan to ship in 90 days | Third-party listing (AI Promo Now); pilot cohort small; credits expire |
| **Wiro for Startups** (https://wiro.ai/startups) | Up to $5,000 API credits ($200–$5,000 by stage), no purchase | One chat message with company details; credits go to Wiro workspace | Unverified third-party (Sourcey); manual review; unknown model quality |
| **Microsoft for Startups** (https://startups.microsoft.com) | Free Azure credits + AI infrastructure via LinkedIn profile only | Must have active LinkedIn, building SaaS/MVP/AI wrapper; no VC needed | Azure-focused; may not cover our specific API stack; approval not instant |
| **Grok for Builders** (https://grok.com/builders) | Free $200/mo Ultra plan (50× Plus quota), early model access, engineering support | Rolling applications; aimed at indie devs/OSS maintainers | X/Twitter ecosystem lock-in; new program; terms may change |
| **ElevenLabs Grants** (https://elevenlabs.io/grants) | 12 months, 33M chars (~$5,500 value) for real products <25 employees | Not for agencies or under-18 products; real product required | We already have ElevenLabs free tier; grant is separate application |
| **Deepgram Startup** (https://deepgram.com/startups) | $1,000–$100,000 over 12 months for early-stage voice products | Agencies excluded; must have voice product | Voice-specific; not a general LLM credit |

*All above are third-party listings — verify on provider’s own pricing/docs page before applying.*

## Spend less with what you already have

- **Claude Code (iPhone app):** Start a **new chat per topic** (tap `+` → New Chat) instead of continuing long sessions — each message resends full context. Move repeated prompts (e.g. “write a GitHub Action”) into a **skill file** (`.claude/skills/`) and invoke it — cuts prompt tokens ~80%.
- **Repo change 1:** In `.github/workflows/scout.yml`, swap the Claude call in `scan.mjs` for **Gemini Flash via Cloudflare AI Gateway** (already connected) — `model: "gemini-2.5-flash"` — saves Opus tokens on routine scanning. *Claude can do this: change the model string in the fetch call.*
- **Repo change 2:** Add **cache TTL** to `scout/latest.md` read in `report.mjs` — `const cached = await kv.get('scout:latest', { cacheTtl: 3600 })` — avoids re-fetching GitHub data within the hour. *Claude can do this: wrap the fetch in a KV get/set with 1h TTL.*

## Ignore for now

- `anthropics/claude-plugins-official` — needs server runtime
- `modelcontextprotocol/python-sdk` — Python, not our Node stack
- `obra/superpowers` — unclear fit, no license seen
- `google/skills` — may require managed infrastructure
- `wrong-nebula/sculta` — too new, unproven
- `cloudflare/security-audit-skill` — security audit, not our use case

## Do this now

Open the **stickman-video-director** repo on GitHub (phone browser), tap `SKILL.md`, copy the install line, open Claude Code app → new chat → paste → run `--help`. 5 minutes.
