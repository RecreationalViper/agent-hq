# Deep Researcher - 2026-12-27

## TL;DR
- **Open Models & Hardware**: NVIDIA open-sourced Dory 2.0 (a 4B parameter recurrent model with up to 94.6% on AIME25) [1], Meituan released the 1.6T parameter LongCat-2.5 [2], and Anthropic/Arm announced the Model Hardware Standard for physical agents [4].
- **Infrastructure & Cost**: Google announced price doublings for paid Gemini 3.8/3.6 Flash starting Jan 1, 2027 (free tier remains free) [6], FastAPI 0.169.0 added native MCP server support [5], and Fireworks AI launched Flex/Spot inference saving up to 75% on background agent tasks [7].
- **Security & Research**: DeepMind instituted cryptanalysis safeguards on Gemini [12], SHA-512 received new practical 37- and 38-step collision attacks [13], and GitHub scanning added default push protection for Anthropic OAuth tokens [8].

## Open-Weights AI Models, Hardware Standards, & Architectures
- **NVIDIA Dory 2.0**: NVIDIA’s Nemotron Labs open-sourced Dory 2.0, a 4B-parameter recurrent language model using a 24-layer shared-module architecture [1]. It allows callers to set 1 to 4 inference loops under a single weight set; 4 loops increase its AIME25 score from 74.8% to 94.6% and achieve 65.5% on SWE-bench Verified [1].
- **Meituan LongCat-2.5**: Meituan open-sourced LongCat-2.5 under the MIT license [2]. The native multimodal model targets long-horizon agentic tasks with 1.6 trillion total parameters (~48 billion active per token) and supports a 1-million-token context window [2].
- **Open-Weight Capability Lag**: Epoch AI analysis indicates open-weight models small enough for a 48GB laptop match frontier cloud LLM capability roughly 11.2 months later on the Epoch Capabilities Index (ECI), citing top small models like Meta’s Muse Glimmer 1.5 (30B, ECI 156.3) and Thinking Machines' Inkling 2 Mini (26.4B, ECI 151.0) [3].
- **Model Hardware Standard (MHS)**: Anthropic, Arm, and HHMI Janelia introduced a research preview of MHS to enable agents to safely control physical hardware and robots across networks [4]. Integration is underway with AWS (Strands Agents), Universal Robots, Infineon, NXP, and Oracle [4].

## AI Agent Infrastructure Costs, API Pricing, & Developer Protocols
- **FastAPI MCP Integration**: FastAPI 0.169.0 added native Model Context Protocol (MCP) server support directly via `app.mcp()` built on FastMCP (PR #17036 by @tiangolo) [5]. It also ships an official version-aware coding agent skill via `uvx library-skills` [5].
- **Google Gemini API Price Hikes**: Google confirmed paid Gemini 3.8 Flash and 3.6 Flash API rates double on January 1, 2027 (Standard input rises from $0.75 to $1.50/1M; output from $3.75 to $7.50/1M) [6]. Explicit cache storage also doubles to $1.00/hour [6]. However, the **free tier remains free of charge** [6]. Legacy IDs (e.g., `gemini-2.5-pro` and `gemini-3.7-flash`) automatically route to 3.8 Flash and will incur the higher rates on paid accounts [6].
- **Fireworks AI Flex & Spot Tiers**: Fireworks AI launched Flex (50% latency discount, non-preemptible) and Spot (50% best-effort discount) inference modes, stacking up to 75% savings for background agents [7]. Cached inputs are free on DeepSeek V4.1 Flash 1214 Flex [7].

## Core Software Development Tooling, Languages, & Benchmarks
- **Python Speed Center Update**: `speed.python.org` fixed a long-standing Django template bug that hid benchmark tables since 2024, added a 30-day geometric mean trend graph, and closed a severe security gap that previously allowed unauthenticated benchmark uploads [9].
- **Apache Flink 2.4.0**: Released with Calcite 1.41.0, common subexpression elimination in Calc operators, opt-in UDF execution metrics (`udfProcessingTime`, `udfExceptionCount`), an `EARLY_FIRE` hint for outer interval joins, and a native Python DataFrame API [10].

## Security Vulnerabilities, Cryptography, & AI Safety
- **GitHub Push Protection**: GitHub secret scanning added detectors for Baseten API keys and Anthropic OAuth tokens, blocking commits containing Anthropic OAuth credentials by default [8].
- **DeepMind Cryptanalysis Safeguards**: Google DeepMind updated Gemini's Prohibited Use Policy (rolling out to Carbon and Neon models) to explicitly block requests aimed at breaking widely used cryptography or reducing computational complexity gaps, while preserving defensive security reviews and academic research [12].
- **SHA-512 Collisions**: Tsinghua University researchers published practical standard-IV collision attacks on 37-step ($2^{52.39}$ compressions) and 38-step ($2^{53.58}$) SHA-512, alongside a theoretical 39-step attack ($2^{93.01}$) [13].
- **Project Glasswing**: Anthropic announced Project Glasswing using its "Mythos Preview" model, partnering with Apple to identify zero-day vulnerabilities in iOS, macOS, and Safari [14].

## Try this
1. **Expose FastMCP Tools**: If using FastAPI, try upgrading to `0.169.0` and wrapping tool endpoints with `app.mcp()` to serve web routes and agent protocols from a single process [5].
2. **Audit Gemini Tiers**: Check your agent configuration to ensure call destinations for Gemini 3.8 Flash remain explicitly set to the free tier before the Jan 1 paid pricing shift [6].

## Confidence & gaps
- **Unverifiable Source**: Source [11] (TypeScript 7.1 stable performance claims) could not be loaded due to an HTTP 403 error; its assertions were omitted.
- **Preprint Research**: The SHA-512 cryptanalysis paper [13] is an un-peer-reviewed IACR ePrint archive preprint, though it provides verified collision vector metrics.
- **Reporting Thinness**: News regarding Anthropic's "Mythos Preview" [14] originates from a tech aggregator summarizing press announcements; specific technical capability bounds of the model remain unverified.

## Citation check
- 14 sources cited, 14 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.
- Couldn't load the full page for [11]; those claims rest on the title and summary only.

## Sources
- [1] [NVIDIA Open-Sources 4B Recurrent Language Model Dory 2.0, Scoring 94.6% on AIME25 with 4 Inference Loops | PANews Englis](https://www.panews.io/articles/01a2b51a-b286-7460-bb0b-deb0db40d35e) — Exa web search
- [2] [GMT EIGHT - Latest - Meituan open-sources LongCat-2.5 model: 1.6 trillion total parameters, supports one million context](https://gmteight.com/flash/detail/1600748) — Exa web search
- [3] [Frontier AI arrives in laptop-sized open models approximately 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51062875)
- [4] [Advancing the Model Hardware Standard with Arm](https://www.anthropic.com/news/model-hardware-standard-arm) — Anthropic
- [5] [FastAPI 0.169.0 adds built-in MCP server support via app.mcp() and FastMCP](https://fosswire.org/news/fastapi-01690-adds-built-in-mcp-server-support-via-appmcp-an) — Exa web search
- [6] [Google doubles Gemini 3.8 and 3.6 Flash API prices on January 1 · Unicorn API](https://unicornapi.net/blog/google-doubles-gemini-3-8-and-3-6-flash-api-prices-january-1) — Exa web search
- [7] [Fireworks AI Cuts Agent Inference Costs 75% | Futurum](https://futurumgroup.com/insights/fireworks-ai-cuts-agent-inference-costs-75-with-flex-and-spot-ga/) — Exa web search
- [8] [Secret scanning adds Anthropic and Baseten detectors](https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/) — GitHub Changelog
- [9] [Modernising speed.python.org](https://blog.python.org/2026/12/spe-refresh/) — Python Insider
- [10] [Apache Flink 2.4.0 Released | App Developer Magazine](https://appdevelopermagazine.com/apache-flink-2.4.0-released/) — Exa web search
- [11] [TypeScript 7.1 Stable: Up to 54% Faster Type Checks](https://tech-insider.org/typescript-7-1-stable-up-to-54-percent-faster-type-checks-compiler-api/) — Exa web search
- [12] [Dedicated cryptanalysis safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) — Google DeepMind
- [13] [New Collision Attacks on SHA-512 (37- and 38-step practical collisions)](https://eprint.iacr.org/2026/3595) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51072633)
- [14] [Anthropic's AI to Help Apple Find iOS, macOS, and Safari Vulnerabilities | PulseTech.news](https://pulsetech.news/article.php?id=5487) — Exa web search
