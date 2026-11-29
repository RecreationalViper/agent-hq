# Studio video toolkit

Editing skills for Claude, which does the actual cutting (see AGENTS.md). Added 2026-11-29.

- **Rules:** `studio/VIDEO_RULES.md`. Default is sideways full screen, kept as the clips arrive. Upright 9:16 is available on request.
- **Skills:** 35 curated skills in `.claude/skills/`. Any Claude session that opens this repo loads them.
  - **Remotion (10):** best-practices, create, markup, render, captions, studio, docs, multimedia, license, motion-graphics.
  - **Clip and edit craft:** editing-videos, shorts, editor, video-cut, video-understand, video-to-shorts, video-director, cut-as-code, trailer-teaser, sports-highlight, gaming-vod, clip-miner-pro, retention-reel, hook-lab, reaction-duet.
  - **Finish and QC:** video-qa, video-color-grade, finishing-pro, music-and-mix, platform-pack, captions, film-taste, motion-craft.
  - **Engines:** video-studio-core, hyperframes.
- **Left out to keep the repo small:** the 52 MB CC0 sound library and the full source repos. Run `bash studio/toolkit/fetch-extras.sh` to get them back. Add `--install` to also install Remotion and the Python tools, if the machine has internet for npm and PyPI.
- **FFmpeg MCP server (optional):** add this to `.mcp.json` where uv and PyPI are available:
  `{"mcpServers":{"ffmpeg-mcp":{"command":"uvx","args":["ffmpeg-mcp-studio"]}}}`
- **Licenses:**
  - Source repos are MIT, except HyperFrames, which is Apache-2.0. Their notices are in `licenses/`.
  - Remotion: free for up to 3 people; larger companies need a paid license.
- **Standalone apps, not wired in:**
  - openshorts: needs a Gemini key and an LLM key.
  - Shorts Generator: needs Gemini, OpenAI and MuAPI keys.
  - autoclip: runs locally with Ollama, no key.
  - Keys go in GitHub Actions secrets only.
- **Security audit:** nothing unsafe found. Install scripts were read and not run.
