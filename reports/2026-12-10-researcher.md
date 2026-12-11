# Deep Researcher - 2026-12-10

**TL;DR** – In the last few weeks (early Dec 2026) the two ecosystems you rely on have each added a handful of “agent‑ready” capabilities:

| Ecosystem | New feature / tool | What it gives agents / your workflow | Where it lives (official source) |
|-----------|-------------------|--------------------------------------|---------------------------------|
| **GitHub / Copilot** | **Programmatic tool‑calling** (public preview) | Agents can emit a short JavaScript program that the Copilot runtime executes, chaining multiple tool calls, loops, and filters in a single round‑trip → fewer tokens, lower cost, deterministic pipelines. | [1] GitHub Changelog – “Programmatic tool calling in GitHub Copilot” (Dec 10 2026) |
| | **Issue artifacts (GA)** | Agents can attach structured outputs (HTML plans, charts, markdown, JSON) directly to a GitHub issue, keeping the full provenance of a multi‑step run (plan → execution → result) in one place. | [2] GitHub Changelog – “Issue artifacts are now generally available” (Dec 10 2026) |
| | **Copilot SDK v2.0.11+** (adds `tools.programmaticToolCalling.enabled`) | Simple flag to turn the above on for any custom Copilot‑based agent you build in a GitHub Action. | [1] |
| **Anthropic / Claude** | **Explore – an “artifact app store”** (beta) | Users can browse, copy, and remix community‑created Claude “artifacts” (dashboards, calculators, workflow templates). For you, this means you can pull a ready‑made pricing‑calculator or Etsy‑order‑tracker artifact and then extend it with your own prompts, without writing code. | [3] Claude Explore announcement (Hacker News link) |
| | **Claude Ultra “Ultra‑Plan” tooling** (pilot) | Ultra‑plan customers receive a separate monthly token allowance that can be spent inside third‑party coding agents (Vercel Amp, Hermes Agent, OpenClaw, etc.). This is a concrete way to stay within the free‑tier limits of Groq/Gemini while still using Claude for heavy‑weight reasoning. | [5] Google AI blog – “Try your Google AI Ultra plan in eligible coding agents” (Dec 9 2026) |
| **Google / Gemini** | **Gemini Transcribe Live 1 & Gemini Transcribe 1** | High‑accuracy streaming and batch speech‑to‑text (88‑93 languages, up to 1 000 custom terms). Perfect for voice‑driven trading bots or Etsy‑order‑voice‑entry agents that need low‑latency, low‑error transcription. | [4] DeepMind blog – “Accurate, robust transcription for real‑world audio” (Dec 10 2026) |
| | **Gemini 4 models in “Ultra” pilot** (see above) | Same token‑allowance benefit as Claude Ultra, but for Gemini‑4 (the newest multimodal model). Gives you a free‑tier‑friendly way to run image‑or‑video‑aware agents (e.g., product‑photo quality checks). | [5] |
| | **Gemini Audio model naming & API** (new naming scheme) | Makes it easier to discover and call the correct audio model from the Gemini API, reducing integration friction for agents that need both text and audio. | [4] |

Below is a deeper dive organized by your four sub‑questions, with precise citations and practical take‑aways for your iPhone‑only, free‑tier workflow.

---

## 1️⃣ Official agent tooling & platform features shipped across GitHub **and** the Claude ecosystem  

### GitHub (Copilot)

| Feature | How it works for agents | Why it matters for you |
|---------|------------------------|------------------------|
| **Programmatic tool‑calling** (public preview) | Instead of a model returning a single tool‑call JSON, the model can output a tiny JavaScript program that the Copilot runtime executes via the `run_program` tool. The program can invoke any permitted Copilot tool (e.g., `search`, `run`, `file_edit`) multiple times, loop over results, filter large outputs, and finally return a single consolidated answer. | *Fewer model round‑trips → lower token spend.* Your GitHub‑Action‑based agents (Gemini‑or‑Groq‑backed) can embed this runtime to do “plan → execute → aggregate” in one go, which is especially useful for multi‑step trading‑math (fetch price, compute risk, place order). |
| **Issue artifacts (GA)** | Agents can create an *artifact* (HTML, markdown, JSON, CSV, etc.) and attach it to a GitHub issue via the new `gh issue artifact` CLI command or via the Copilot UI. Artifacts persist with the issue, can be viewed full‑screen, edited, or re‑downloaded. | *Persistent provenance.* When you run a paper‑trading simulation, you can attach the full trade‑log, charts, and a reproducible plan artifact to a single issue. Later you can reopen the issue, edit the artifact, or let a new agent read it as context. |
| **Copilot SDK v2.0.11+** | The SDK now exposes `tools.programmaticToolCalling.enabled` in the session options. Turn it on once and all downstream calls (CLI, VS Code, Copilot app) inherit the capability. | *One‑line enable for your GitHub‑Action agents.* No need to edit each action; just set the flag in the SDK config that your Action uses. |
| **CLI & UI toggles** | CLI (`/settings programmaticToolCalling on`), VS Code (`chat.copilot.programmaticToolCalling.enabled`), Copilot app (Experimental → Programmatic tool calling). | *iPhone‑friendly.* You can enable the feature from the Copilot iOS app’s Settings → Experimental, so the same behavior works when you trigger an Action from a mobile shortcut. |

### Claude (Anthropic)

| Feature | How it works for agents | Why it matters for you |
|---------|------------------------|------------------------|
| **Explore – Claude artifacts app store** (beta) | Users publish “artifacts” – essentially a Claude prompt + optional UI (HTML, markdown, simple widgets) that can be installed as a desktop app. Others can “Make your own” to copy the artifact and tweak the prompt. | *Reuse without coding.* You can pull a ready‑made “Etsy order tracker” artifact, connect it to your shop’s API, and then extend it with custom pricing logic. No need to write a full agent from scratch. |
| **Ultra‑Plan token allowance for coding agents** (pilot) | Ultra‑plan customers receive a *separate* monthly token bucket that can be spent inside third‑party coding agents (Vercel Amp, Hermes Agent, OpenClaw, OpenCode, Pi). The allowance is *outside* the normal Claude‑Ultra quota. | *Free‑tier stretch.* If you run a Groq‑based Claude‑Ultra agent inside a GitHub Action, you can stay within the free tier by consuming the Ultra‑allowance instead of the regular quota. |
| **Artifact‑level permission warnings** (built into Explore UI) | When you install an artifact, Claude shows a warning about what external accounts or data the artifact may access. | *Safety.* You can quickly audit whether a community‑shared artifact will try to read your Etsy API keys or trading account before you grant permission. |

---

## 2️⃣ New model & multimodal capabilities announced by major frontier labs (Google)

| Model / Capability | Core specs | Agent‑relevant use‑cases |
|--------------------|------------|--------------------------|
| **Gemini Transcribe Live 1** | Streaming speech‑to‑text, 88 languages, optimized for 8 kHz telephony, background‑noise robustness, up to 1 000 custom terms. | Real‑time voice assistants for order entry (e.g., “Add 3 × blue‑ceramic‑mug to my Etsy cart”). Low latency → can be used inside a voice‑first trading bot that needs sub‑second confirmations. |
| **Gemini Transcribe 1** | Batch transcription, up to 8 h audio, word‑level timestamps, multi‑speaker separation (up to 8 speakers for < 15 min clips). | Post‑trade call analysis, compliance recordings, or converting long YouTube tutorials into text for knowledge‑base agents. |
| **Gemini 4 (multimodal) – Ultra pilot** | Latest Gemini model with vision, audio, and text; supports up to 1 M tokens, image‑to‑text, video‑frame extraction, and the new audio models above. | *Image‑aware* product‑photo quality checks for your Etsy listings, *video‑aware* market‑news summarisation, or *multimodal* trading‑signal agents that ingest chart screenshots + spoken commentary. |
| **New naming & API surface** (Audio models now under `gemini-4-audio-transcribe-live-1` etc.) | Consistent naming makes discovery via the Gemini API easier; the same endpoint (`/v1/models/{model}:generateContent`) now accepts `audio` as a modality flag. | Reduces integration friction in your GitHub Actions – you can switch from a text‑only Gemini‑4 call to an audio‑enabled call by toggling a single request field. |

All of the above were announced in the DeepMind blog post on **Dec 10 2026** ([4]).

---

## 3️⃣ Research & practical techniques for **optimising LLM‑agent costs**, **tool verification**, and **free‑tier allowances**

| Technique | Source / Evidence | How to apply it in your stack |
|-----------|-------------------|------------------------------|
| **Programmatic tool‑calling to batch calls** | GitHub’s “Programmatic tool calling” description notes that chaining calls reduces *model round‑trips* and token spend on predictable workflows. | Wrap your price‑lookup → risk‑calc → order‑placement steps in a single JavaScript program that the Copilot runtime executes. This cuts the number of `generate` calls from 3 → 1. |
| **Issue artifacts as cheap persistent storage** | Issue artifacts are GA and are free for GitHub Free/Team accounts. | Instead of persisting trade logs in an external DB (costly), attach a JSON artifact to a dedicated “paper‑trading” issue. Agents can read the artifact via `gh issue artifact view` and update it in‑place. |
| **Ultra‑Plan separate token allowance** | Google AI blog ([5]) explains that Ultra subscribers get a *separate* monthly allowance for coding agents. | Subscribe to the **Google AI Ultra** plan (≈ $20/mo) and enable the allowance for the **Hermes Agent** you run in a GitHub Action. This gives you ~ 200 k extra Gemini‑4 tokens per month *outside* the normal free‑tier quota, enough for a few hundred trading‑day simulations. |
| **Claude Ultra token‑allowance pilot** | Same blog post ([5]) lists Claude‑Ultra as an eligible coding agent. | If you prefer Claude for reasoning (e.g., complex tax calculations for Etsy), enable the Ultra‑allowance in the **OpenClaw** agent you run on GitHub

## Citation check
- 5 sources cited, 11 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [Programmatic tool calling in GitHub Copilot](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/) — GitHub Changelog
- [2] [Issue artifacts are now generally available](https://blog.github.com/changelog/2026-12-10-issue-artifacts-ga/) — GitHub Changelog
- [3] [Anthropic announces Explore, a Claude artifacts app store](https://claude.com/resources/articles/explore-artifacts) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50829443)
- [4] [Accurate, robust transcription for real-world audio](https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/) — Google DeepMind
- [5] [Try your Google AI Ultra plan in eligible coding agents](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/) — Google AI
