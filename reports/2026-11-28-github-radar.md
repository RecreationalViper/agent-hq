# GitHub Radar - 2026-11-28

## Adopt today (nothing new cleared the bar)
Nothing to adopt today. (Radar is quiet this scan; first steps below are for what’s already on WATCH from earlier.)

## Free tokens worth checking (new web findings)
- **Free LLM API lists (3rd-party, unverified) — Exa/links below**  
  - Claims: “what’s still free / real limits” across providers.  
  - Verify on provider site: check the *official* free-tier page/rate limits for the exact model + whether it requires a card.  
  - Risk: **third-party summaries; limits can change and may omit account-specific details.**  
  - Signup URLs (go to provider docs after you verify there):  
    - https://adityaarsharma.com/free-llm-api/  
    - https://aiforgeguide.com/free-llm-api-free-tier/  
    - https://freellmapi.co/best-free-llm-apis-2026  

## Spend less with what you already have
- **Claude Code: split sessions by task to cut re-sending context**  
  - What to do (phone): open Claude Code → start a *new chat* for “Scout updates” vs “Payhip/printing changes” vs “Bugfixes”, so each chat stays short.
- **Repo setup change (needs Claude): enable cheaper model + cache where possible**  
  - Change to make: **in your GitHub Actions workflows that call Gemini/Groq/OpenRouter**, switch to the lowest-cost model you’re using for “draft-only” steps and ensure you reuse results (don’t re-generate the same report text).  
  - Claude can do this: **edit the workflow file(s) that run the AI/report generation** (look for `model:`, `system prompt`, or “report re-ask” blocks) to (1) use a smaller model for summarization and (2) skip regeneration when the input hash hasn’t changed.

## Ignore for now
- **clipy-recorder/clipy — brand-new recorder repo** (needs traction; new + unproven)

## Do this now:
Open **Claude Code** → do **one** new “daily task” chat (separate from your current one) for today’s work.
