# GitHub Radar - 2026-12-30

# GitHub Radar — 2026-12-30

## Adopt today

1. **NVIDIA/SkillEvaluator** — Skill evaluation framework with `SKILL.md` standard (Apache-2.0, 5.2k★). Fits: we track agent skills in GitHub Actions; this gives a reusable eval format. **5-min step:** Open `examples/shared-answer-key/SKILL.md` → tap “Raw” → check if the schema matches our skill files.

2. **google/skills** (watchlist, score 94) — Google’s official skill library for agents. Fits: we use Gemini via AI Gateway; skills port across models. **5-min step:** Open repo → scan `skills/` folder → pick one to test in a throwaway Actions workflow.

3. **cloudflare/security-audit-skill** (watchlist, score 91) — Security audit skill for agents. Fits: runs in Cloudflare Workers (our stack); zero-server. **5-min step:** Open `skill.yaml` → verify it calls only Workers AI endpoints → if yes, add to `scout/watched.json`.

## Free tokens worth checking

| Offer | Claim | Verify on provider site | Risk |
|-------|-------|-------------------------|------|
| **Exa for Open Source** [9] | $50–$10k/mo Exa API credits + up to $1k cash grants for OSS projects | Check eligibility: “projects of any size can apply” and credit renewal terms | Third-party program; credits reset monthly, not guaranteed renewal |
| **Grok for Startups** (xAI) [7][8] | Up to 6 months Grok API/Build/Bot credits; no funding/revenue required; solo founders eligible | Confirm “Pre-revenue” and “Not spending yet” options still exist on official form | New provider (not in our chain); manual review; credits non-transferable |
| **Z.ai / GLM** [1][2] | Free tier with daily cap; no card needed | Check current daily token limit and model lineup on z.ai | Chinese provider; latency from US/EU; terms may change |

*Nothing else new — all other listed APIs (Gemini, Groq, Cloudflare Workers AI, Cohere, NVIDIA NIM, OpenRouter, Mistral, ElevenLabs) are already in our connected backup chain.*

##
