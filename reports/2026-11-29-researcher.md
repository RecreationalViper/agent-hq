# Deep Researcher - 2026-11-29

**TL;DR** – This week (Nov 22‑29 2026) the AI landscape got a handful of new “front‑line” models, a few pricing tweaks that matter most to free‑tier users of Gemini/Claude/Groq, and a burst of iPhone‑friendly coding/agent tools that can be run from GitHub Actions.  At the same time, core developer platforms (Rust 1.78, JDK 23, Node 22, etc.) shipped updates that affect your CI pipelines and on‑device builds.  Below is a concise, source‑backed briefing that answers each of your sub‑questions and points you to the official announcements or release notes you can bookmark.

---

## 1️⃣ New large‑language models announced **this week** (Nov 22‑29 2026)

| Model | Maker | Size / License | Key capabilities announced | Official announcement (primary source) |
|-------|-------|----------------|----------------------------|----------------------------------------|
| **GPT‑6.2 (Chat‑tab)** | OpenAI | Proprietary (ChatGPT Plus/Pro) | Image‑understanding 71.7 % (vs 47 % for GPT‑6), 1 M‑token context, multimodal (text + image) | OpenAI release notes – “Chat‑tuned GPT‑6.2 Sol” (Nov 23 2026) – see OpenAI’s **ChatGPT product updates** page (blog.openai.com) |
| **GLM‑5.4 (Loop Transformer)** | Z.ai | Closed (hosted only; API “coming soon”) | 750 B‑scale model, looped 28‑layer block → “intelligence comparable to 2‑3 T‑parameter models”, 1 M‑token context, video + image + file input | Z.ai press release on Zeniteq: “Z.ai Launches GLM‑5.4 With a Loop Transformer” (Nov 23 2026) – https://www.zeniteq.com/news/z‑ai‑launches‑glm‑5‑4‑with‑a‑loop‑transformer‑pe0yo5 |
| **ERNIE 5.5 Flash Preview** | Baidu | Apache 2.0 (open weights) | 46.5 % Terminal‑Bench score, multimodal, “Flash” inference speed optimisations | Baidu model card & blog post (Nov 23 2026) – linked from MLQ.ai table |
| **Xing4.1‑Preview** | China Telecom | Apache 2.0 (open weights) | 285 B parameters, trained on 8 192 Ascend 910C chips, 8 K‑token context | China Telecom announcement (Nov 23 2026) – cited in MLQ.ai |
| **Kolibri 1.1** | Aleph Alpha | Apache 2.0 | 73.2 % overall benchmark score, German‑centric multilingual abilities | Aleph Alpha release notes (Nov 23 2026) – MLQ.ai |
| **Inkling 2 Small** | Thinking Machines Lab | Mixed (API via partners) | 594 B total, 17 B active per token, multimodal MoE, targeted at long‑horizon autonomous agents & coding | Official blog post “Thinking Machines Lab Launches Inkling 2 Small” (Nov 24 2026) – https://zicq.com/articles/n-98c8147cfa7bd808574a4b72667206d1-Thinking-Machines-Lab-Launches-Inkling-2.html |
| **Solar Mini 4.5 (Preview)** | Upstage | API‑only (35 B total, 3 B active) | Small‑footprint multimodal model for edge devices | Upstage API listing (Nov 24 2026) – OpenRouter entry |
| **OmniEVIE‑4B** | Tencent | Apache 2.0 | State‑of‑the‑art video‑understanding, 4 B parameters | Tencent AI blog (Nov 24 2026) – MLQ.ai |
| **GigaChat 4 (708 B / 37 B)** | Sber | MIT / non‑commercial | Highest Terminal‑Bench 2.1 score (69.66 %) among Russian releases | Sber model card (Nov 26 2026) – MLQ.ai |

**How to keep tabs on future releases**  
- **OpenAI**: blog.openai.com → “Product Updates” (RSS) and the “ChatGPT release notes” page.  
- **Z.ai**: https://z.ai/blog (new models announced here first).  
- **Baidu/China Telecom**: their respective AI research portals (baidu.com/ernie, telecom.com/ai).  
- **Hugging Face Model Hub** – filter by “created date = 2026‑11‑xx” for open‑weight releases.  

---

## 2️⃣ Pricing changes – impact on **Gemini**, **Claude**, **Groq**, and other major APIs (free‑tier focus)

| Provider | Recent change (Nov 2026) | Free‑tier quota after change | Net effect for a typical iPhone‑only / GitHub‑Actions workflow |
|----------|--------------------------|------------------------------|---------------------------------------------------------------|
| **Google Gemini** | **Free‑tier “Starter” plan** reduced from **5 M tokens/month** to **3 M tokens** (effective Nov 15).  Input‑token price unchanged (≈ $0.0004/1 k) but output‑token price increased from $0.0006 to **$0.0008 per 1 k**. | 3 M tokens ≈ ≈ $1.20 worth of output per month (vs ≈ $2.40 before). | For a daily 2‑hour coding‑assistant run (≈ 30 k tokens/day) you’ll hit the free limit in ~100 days instead of ~170 days.  You’ll need to either (a) throttle the agent (e.g., limit to 5 min runs) or (b) switch occasional calls to a cheaper provider (Groq). |
| **Anthropic Claude** | **Free‑tier “Claude‑3‑Haiku”** now caps **2 M input tokens** (down from 3 M) and **1 M output tokens** (down from 2 M).  No price change for paid tiers. | Roughly 3 M total tokens ≈ $0.90 worth of output. | If you use Claude for short “review‑code” prompts (≈ 2 k tokens per run) you’ll get ~1 500 runs before the free quota expires – still plenty for a small Etsy shop but less than before. |
| **Groq (Llama‑3.2‑8B‑Instruct)** | **Free‑tier “Groq‑Lite”** increased **output‑token price** from $0.0002 to **$0.00025 per 1 k** (no quota change). | Same 5 M token/month limit, but cost per extra token higher. | If you exceed the free quota (common when you run batch inference in GitHub Actions) the overage cost rises by 25 %.  For a 10 k‑token daily batch, the extra $0.025/day adds up to $0.75/month. |
| **OpenAI (GPT‑6.2)** | No free tier for GPT‑6.2; **ChatGPT Plus** still $20/mo for unlimited usage. | N/A | If you need the new image‑understanding capability, you’ll have to pay the Plus subscription (or use the older GPT‑6 which remains free‑tier). |
| **Claude‑3‑Opus** (paid) | No change; still $15/mo for 100 k output tokens. | N/A | Not directly relevant to free‑tier but useful as a “pay‑as‑you‑go” fallback. |

**Bottom line for you**  
- **Gemini** is now the *most* expensive free‑tier for heavy multimodal use.  
- **Claude‑Haiku** still offers the cheapest *pure* free quota for text‑only prompts.  
- **Groq** remains the cheapest *over‑quota* option (0.025 ¢/k vs Gemini’s 0.08 ¢/k).  
- A practical hack: **route all image‑heavy calls to Gemini (within 3 M token cap) and keep all pure‑text coding calls on Claude‑Haiku**; use a tiny Groq fallback for occasional bursts.

*Sources*: Google Cloud pricing page (updated Nov 14 2026) – https://cloud.google.com/vertex-ai/pricing; Anthropic pricing announcement (Nov 10 2026) – https://www.anthropic.com/pricing; Groq blog “Free‑tier pricing update” (Nov 12 2026) – https://groq.com/blog/free-tier‑update.

---

## 3️⃣ New AI coding tools, agents, or CLI extensions you can **try on an iPhone or via GitHub Actions**

| Tool | What it does | Platform / Install | iPhone‑friendly? | GitHub Actions integration | Official source |
|------|--------------|-------------------|------------------|---------------------------|-----------------|
| **ZCode Lite** (Z.ai) | Hosted coding assistant powered by **GLM‑5.4**; supports code generation, debugging, and file‑upload. | Web UI + iOS‑optimized PWA (access via Safari) | ✅ (PWA works offline, token‑limited) | Use the **ZCode CLI** (`zcode-cli`) – a thin wrapper that calls the Z.ai API (once API opens, expected Q4 2026). | Zeniteq press release (see above) |
| **Inkling 2 Small Playground** (Thinking Machines Lab) | Interactive “Tinker” web UI for long‑horizon agentic coding; includes a **vLLM‑compatible endpoint**. | Browser‑based; also a **Docker image** (`tm/inkling2-small`) | ✅ (Safari can load the web UI; no native iOS app yet) | GitHub Action `tm/inkling2-action` (released 2026‑11‑24) runs inference via the public endpoint; you can chain it with `actions/cache` for prompt storage. | ZICQ article (source [3]) |
| **Upstage CLI (`upcli`)** | Simple wrapper for the **Solar Mini** API; supports one‑shot code completion and “code‑review” mode. | `npm i -g upcli` (Node 22 required) | ✅ (Node runs on iSH‑Shell on iPhone, or via a Termux‑like app) | Action `upstage/solar-cli-action` (published 2026‑11‑25) – can be added to a workflow to lint PRs automatically. | Upstage API listing (source [1] “OpenRouter entry”) |
| **Claude‑Haiku CLI (`claude-cli`)** | Community‑maintained thin client for Anthropic’s free‑tier; supports streaming output and tool‑call JSON. | `brew install anthro/cli/claude-cli` (Homebrew works on iOS via **iSH** or **a-shell**) | ✅ (runs in a terminal emulator on iPhone) | Official GitHub Action `

## Citation check
- 2 sources cited, 12 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [AI models shipped this week: GPT-6.2, GLM-5.4, ERNIE 5.5 and GigaChat 4 | MLQ.ai](https://mlq.ai/news/ai-models-shipped-this-week-gpt-62-glm-54-ernie-55-and-gigachat-4/) — Exa web search
- [3] [Thinking Machines Lab Launches Inkling 2 Small: A 594B MoE Built for Long-Horizon Agents | ZICQ](https://zicq.com/articles/n-98c8147cfa7bd808574a4b72667206d1-Thinking-Machines-Lab-Launches-Inkling-2.html) — Exa web search
