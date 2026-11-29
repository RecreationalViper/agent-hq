#!/usr/bin/env bash
# Restores what the repo leaves out to stay small:
#  1) the CC0 sound library for the editing-videos skill (~52 MB)
#  2) full clones of the source repos (scripts, assets, standalone apps) in ./video-toolkit (gitignored)
# Needs git. Optional installs at the end need network for npm / PyPI.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
mkdir -p video-toolkit
repos="remotion-dev/skills AgriciDaniel/claude-shorts Viprasol-Tech/claude-video-editing-skills
edotheDev/claude-video-kit yubraaj11/ffmpeg-mcp haidrrrry/claude-remotion-skill heygen-com/hyperframes
MakeMyClip/editor WhiteTowerAI/cut-as-code kmilo93sd/agent-video-editor
mutonby/openshorts artbyjazi/autoclip Anil-matcha/AI-Youtube-Shorts-Generator"
for r in $repos; do
  d="video-toolkit/${r//\//_}"
  [ -d "$d" ] || git clone -q --depth 1 "https://github.com/$r" "$d" && echo "ok $r"
done
lib=video-toolkit/kmilo93sd_agent-video-editor/skills/editing-videos/library
[ -d "$lib" ] && cp -r "$lib" .claude/skills/editing-videos/ && echo "restored editing-videos/library"

if [ "${1:-}" = "--install" ]; then
  # Remotion project for renders (license: free for up to 3 people, see studio/VIDEO_RULES.md)
  npx --yes create-video@latest --blank remotion-studio || true
  # Python tools used by the shorts / video-studio skills
  python3 -m pip install --user faster-whisper opencv-python-headless mediapipe || true
fi
