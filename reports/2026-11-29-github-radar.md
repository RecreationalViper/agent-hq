# GitHub Radar - 2026-11-29

## Adopt today (max 3)
- **Rick-newbit/memory-curator (WATCH)** — Long-term memory organization for AI assistants; fits $0/iPhone because it’s just skill files to reference in Claude Code (no hosting). **5-min step:** open repo → tap **SKILL.md** → check the sections/format match how you want your “memory” entries structured.
- **davidalfasunarna/3d-engineering-video-claude-skills (WATCH)** — Claude skill templates for 3D/engineering video workflows; fits iPhone use because skills are copy/paste style and reduce re-explaining. **5-min step:** open repo → open **SKILL.md** → confirm it uses reusable “inputs/outputs” you can map to your existing printable workflow.
- **Nyxera0x/blueprint (WATCH)** — “Blender as code” skill idea; useful only if you’re actually generating blueprint-style assets. **5-min step:** open repo → scan **SKILL.md** for required tools/assumptions (confirm it won’t force a non-$0 setup).

## Free tokens worth checking
- **Nothing new** surfaced in the radar’s connected items for free tokens/credits this scan.  
- Web roundup items to verify (third-party, **not verified by us**):  
  - **Gemini free tier (Google AI Studio)** — Offer claim: permanent-ish free tier for models like Flash (see page). Verify on Google’s official pricing/docs for the exact quotas. **Risk:** limits change; free tier may be model-specific. Official signup: https://ai.google.dev/  
  - **Groq Free tier** — Offer claim: free developer tier with limits. Verify on Groq’s official rate-limits/pricing. **Risk:** caps vary per model/account. Official signup: https://groq.com/  
  - **OpenRouter `:free` models** — Offer claim: free models behind `:free` IDs. Verify on OpenRouter limits docs. **Risk:** daily caps; availability can shift. Official signup: https://openrouter.ai/

## Spend less with what you already have
- **Save Claude Code usage (phone-friendly):** run **/clear** between unrelated tasks (different jobs = different chat), and use smaller repeat prompts by relying on a **single reusable “skill”/template** instead of re-explaining every day.
- **Repo change 1 (exact edit):** in your Claude Code “reusable report” prompt/chat, **shorten the instructions** to: “Return only (a) 3 bullets Adopt today, (b) 3 bullets Free tokens, (c) 1 action Do this now) with no extra commentary.” Claude can do this: update the prompt text you reuse for scans/reports so it has a strict output schema.
- **Repo change 2 (exact file to change):** in the repo’s report generator (the script that turns scan results into the markdown), add a **small cache rule**: if `scout/latest.md` timestamp hasn’t changed, **don’t re-summarize**—just re-render the same sections. Claude can do this: edit the generator file to key off the `GitHub Radar — YYYY-MM-DD` date string.

## Ignore for now
- **Vercel/Zoom “AI credits” accelerators** — may require in-person/onboarding. (needs approval)

**Do this now:** Open **Rick-newbit/memory-curator** → tap **SKILL.md** → decide if the memory format matches your Forever Held workflow.
