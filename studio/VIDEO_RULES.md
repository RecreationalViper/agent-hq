# VIDEO_RULES.md — quality defaults for agent sessions

## Rules
- Render at the source resolution, up to 3840x2160. Never upscale low-res footage and call it 4K.
- Use H.264/H.265 at a high bitrate, 24/30/60 fps matching the source.
- Short-form is 9:16 (1080x1920 or 2160x3840), with captions inside the safe zone.
- Use Whisper for transcription. Cut silences and filler words. Score and pick highlight clips before editing.
- Run a QA pass after each render: check that the file plays, the duration is correct, the captions are readable, and the audio is loudness-normalized (-14 LUFS).
- Prefer the most specific skill for each task; fall back to `remotion-best-practices` when unsure.

## Default vs. upright
- **Default:** keep clips sideways full screen, as they arrive. The 9:16 upright rules above are for when Josiah asks for an upright cut; they're reference, not the default.

## Precedence for MotionVault clip edits
For movie/game/anime clip edits, the Video Editor project playbook (`claude/edit-playbook.md`) wins where it differs:
- Picture stays sideways full screen at 1080x1920 (not rotated upright), with no black bars or blur borders, unless an upright cut is requested.
- No added text or captions burned in, no effects or speed changes. Cutting only.
- No silence or filler-word cutting inside film dialogue. Join only on the film's own shot changes.
- Loudness is about -14 to -10 LUFS, peaks around -1.5 dB, 0.5 s fade-out at the end.
- HDR clips keep their colour tags. Mixed HDR/SDR edits get tone-mapped (zscale + tonemap=mobius, npl=200).

## Licenses
- Remotion: free for individuals and companies of up to 3 people. Larger companies need a paid Company License. Check https://www.remotion.dev/docs/license/pricing before commercial use.
- HyperFrames is Apache-2.0. All other community repos are MIT.
