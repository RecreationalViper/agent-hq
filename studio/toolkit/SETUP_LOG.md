# SETUP_LOG.md — video-production toolkit (2026-11-29)

## Preflight
- Present: node v22.23.5, npm 10.9.9, git 2.43.0, ffmpeg 6.1.1, python3 3.13.18, gh 2.89.0, uv/uvx, docker.
- Network: GitHub reachable. **npm registry and PyPI are blocked** (npm failed twice; curl to registry.npmjs.org and pypi.org gave no connection). Package installs are turned off for this account, so nothing was run through npm, pip, uv sync or docker build.
- Created ./video-toolkit/ (13 shallow clones), ./.claude/skills/ (project-scoped), ./out/.

## Step 1 — Remotion skills
- `npx skills add remotion-dev/skills` failed (npm blocked). Fallbacks `npx remotion skills add` also need npm, so they would fail the same way. `gh skill install` is not a gh command in this version.
- Workaround: cloned remotion-dev/skills and copied its 14 skill folders into .claude/skills/. All 8 requested are present: best-practices, create, markup, render, captions, studio, docs, multimedia. Also copied: elements, interactivity, license, maps, saas, upgrade.
- The repo has no LICENSE file.
- Remotion license, per remotion.dev/docs/license/pricing (summarized from the remotion-license skill's links):
  - Free for individuals and companies of up to 3 people.
  - Otherwise a Company License is needed:
    - Creators: $25 per seat per month.
    - Automators: $0.01 per render, $100 monthly minimum.
    - Enterprise: from $500 per month.

## Step 2 — Community repos (audit → install)
Audit checks: README, LICENSE and install scripts read; grep for curl|bash, obfuscation, credential paths and prompt-injection phrases in SKILL.md. **No repo was unsafe.** Flags reviewed:
- claude-shorts/install.sh and Viprasol/install.sh: copy files into ~/.claude/skills (global). setup.sh pip-installs faster-whisper, mediapipe, opencv and torch into ~/.shorts-skill. Not run; I installed at project scope instead.
- hyperframes: a `curl bun.sh | bash` appears only as an error hint in a test script. The ~/.aws/credentials mentions are docs for its optional AWS Lambda renderer. Benign.
- autoclip: `\x00` bytes are a dummy font in a test fixture. Benign.

| Repo | Skills copied | Runtime deps still missing |
|---|---|---|
| AgriciDaniel/claude-shorts | 1 | faster-whisper, mediapipe, opencv, torch (pip) |
| Viprasol-Tech/claude-video-editing-skills | 95 | faster-whisper, playwright, opencv, mediapipe… (pip) |
| edotheDev/claude-video-kit | 9 | requirements.txt (pip) |
| yubraaj11/ffmpeg-mcp | MCP | added to ./.mcp.json via `uv run --directory`; Python deps need PyPI |
| haidrrrry/claude-remotion-skill | 1 | Remotion npm packages |
| heygen-com/hyperframes | 29 | hyperframes CLI (npm/bun) |
| MakeMyClip/editor | 1 | npm packages + whisper.cpp build |
| WhiteTowerAI/cut-as-code | 10 | none for SKILL text; video-add-motion-graphics is 377 MB of assets |
| kmilo93sd/agent-video-editor | 1 (editing-videos, incl. CC0 assets) | — |

Name clashes were suffixed with the repo name: captions-overlay, changelog-video, cut-the-curve, motion-doctrine, oversized-cursor, seam-craft. Total: 161 skills in ./.claude/skills.

## Step 3 — Standalone apps (cloned only; no installs, no servers)
- mutonby/openshorts (Docker): GEMINI_API_KEY, LLM_API_KEY, ELEVENLABS_API_KEY, UPLOAD_POST_API_KEY, OPENSHORTS_API_KEY, AWS_ACCESS_KEY_ID/SECRET (optional S3).
- artbyjazi/autoclip: no key needed (Whisper + Ollama local). Optional: Anthropic, OpenAI, Gemini, or OpenAI-compatible (OpenRouter, Groq).
- Anil-matcha/AI-Youtube-Shorts-Generator: GEMINI_API_KEY, OPENAI_API_KEY, MUAPI_API_KEY.
- Install steps (docker compose build, pip install) were blocked by the same network policy.

## Step 4
- ./VIDEO_RULES.md written, with a precedence section for MotionVault clip-edit rules.

## Step 5 — Smoke test
- The Remotion render could not run: the `remotion` npm packages can't be downloaded.
- Fallback pipeline check: ffmpeg rendered ./out/test.mp4 (3.0 s, 1080x1920, 30 fps, H.264 High, AAC, fast-start). It decodes with no errors.
