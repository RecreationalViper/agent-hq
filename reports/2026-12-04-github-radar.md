# GitHub Radar - 2026-12-04

# GitHub Radar — 2026-12-04

## Adopt today
Nothing to adopt today. The only new item (`desplega-ai/agent-swarm`) is a self-hosted “Agentic Operating System” — needs a server, not $0/iPhone/GitHub Actions.

## Free tokens worth checking
Nothing new. Every free tier in the web results (Gemini, Groq, OpenRouter `:free`, Cloudflare Workers AI, Cerebras, Mistral, Cohere, SambaNova) is already in your connected backup chain. New offers (Koah+Sail ad-backed inference, ElectronHub $0.25/week, Tavily/Sakana/Devin startup programs) are either third-party/unverified, not actually free, or require eligibility you don’t have.

## Spend less with what you already have
**Claude Code (iPhone app):** Start a new chat per distinct task (tap `+` → New Chat) instead of continuing long threads — this triggers `/clear` automatically and keeps prompt cache warm.

**Repo changes (Claude can do these):**
1. **Move radar report generation to a Node.js Action** — create `.github/workflows/radar-report.yml` that calls Gemini API directly (via Cloudflare AI Gateway) instead of using Claude Code for the weekly summary. Saves ~50k tokens/run.
2. **Shrink CLAUDE.md to <200 lines** — keep only exact build/test/lint commands and non-obvious architectural boundaries; delete generic style rules Claude infers. (Edit `CLAUDE.md` in repo root.)
3. **Cache static prompt prefixes in Actions** — store repo rules/context in `prompts/system.md` and reference it with `cat prompts/system.md` in workflow steps instead of inlining in every `run:` block. Preserves prompt cache across jobs.

## Ignore for now
- `desplega-ai/agent-swarm` — needs always-on server
- `anthropics/claude-plugins-official` — Python SDK, not Actions-native
- `modelcontextprotocol/python-sdk` — Python, needs server
- `obra/superpowers` — self-hosted framework
- `google/skills` — Python CLI, not phone-friendly
- `agentes-chat/agentes-chat` — chat UI, needs hosting
- `erkamyaman/rust-anything` — Rust binary, not Actions
- Koah+Sail free inference — ads in output, unverified third party
- Tavily/Sakana/Devin credits — startup/game-dev only
- ElectronHub — $0.25/week ≠ free

## Do this now
Open the **Actions** tab in this repo on your iPhone, tap the latest `scout` workflow run, check its duration and whether any step used Claude Code — note it for next week’s baseline.
