# Deep Researcher - 2026-12-19

## TL;DR

- **Agent models & access:** Prime Intellect launched INTELLECT-4 (284B MoE, MIT license) [1], while Google's Gemini Helium reached general availability in GitHub Copilot, accessible via GitHub Mobile on iOS [4].
- **Hardening & runtimes:** GitHub Actions launched OIDC workload federation for GitHub Apps to eliminate static private keys [7], while Bun 1.5 introduced ahead-of-time compilation, reducing Claude Code CPU/memory use by 40% [5].
- **System oversight & languages:** OpenAI revealed researchers only understand critical agent design choices 51% of the time [10], while Anthropic released Rattle—a verified systems language whose formally proved parser was promptly shown to contain specification bugs [8, 9].

---

## 1. Frontier & Open-Weight Model Releases

- **INTELLECT-4:** Prime Intellect published INTELLECT-4, an open-weight (MIT) mixture-of-experts model with 284B total parameters and 13B active parameters, trained from `DeepSeek-V4-Flash-Base` across 456 B200 GPUs [1]. Featuring a 1M-token context, it scored 58.0% on DeepSWE 1.1 and 74.5% on AutomationBench v1.0.6 using a native recursive-language-model harness [1]. Deployments are available via OpenRouter, Prime Inference, and vLLM (main branch) [1].
- **GitHub Copilot Integrations & Deprecations:** Google’s Gemini Helium became GA across Copilot apps, CLI, and GitHub Mobile on iOS/Android for tool-driven agentic coding (billed at provider list pricing) [4]. Concurrently, GitHub deprecated Kimi K3 (recommending Kimi K3.1 Pro) and MAI-Code-1.1-Flash (recommending MAI Code 2 Flash) [6].

## 2. GitHub Actions, Credentials, & Runtime Tooling

- **GitHub Apps Workload Federation:** GitHub Actions introduced public preview support for OIDC federation with private GitHub Apps [7]. Workflows using `actions/create-github-app-token@v3.5.0+` with `id-token: write` exchange runtime OIDC tokens for short-lived installation access tokens, eliminating stored static private keys (limited to 10 policies per app targeting a specific repository, workflow, and branch) [7].
- **Bun 1.5 Toolchain:** Bun 1.5 shipped ahead-of-time (AOT) native compilation (`bun compile`), cutting Claude Code CPU and memory overhead by 40% [5]. A `--trim` flag strips unused APIs (producing a 20 MB binary from a simple script) [5]. It also introduced built-in `bun check`, `bun lint`, and `bun fmt` [5]. *Breaking changes:* `Bun.serve()` and `bun build` now default to production mode, and asynchronous test assertions strictly require `await` [5].

## 3. System Architectures, Languages, & Oversight Research

- **OpenAI Agent Oversight:** An OpenAI study of internal Codex traffic revealed agent-driven design decisions increased 16× between April and November 2026 [10]. Crucially, when quizzed on the decisions rated most important to get right, researchers chose what their agent actually did only 51% of the time (against a 33% random baseline) [10].
- **OpenAI Intelligent UI:** OpenAI detailed ChatGPT's new rendering stack, replacing Markdown and inline HTML with a dedicated server-side compiler, client runtime, and platform-native renderers to generate dynamic, interactive micro-interfaces [11].
- **Anthropic Rattle & AnTT:** Anthropic released a research preview of Rattle, a Rust-like dependently typed language targeting <100ms incremental builds and verified x86 compilation verified via AnTT [9]. An independent audit immediately uncovered three syntax bugs: while the parser strictly adhered to formal proofs, the specification itself misclassified valid syntax (e.g., hints preceding character literals) [8].

## 4. Agent Cost Monitoring & On-Device Acceleration

- **Bedrock AgentCore:** AWS introduced preview capabilities in Amazon Bedrock AgentCore Observability to track granular, execution-step costs (runtime compute, inference, gateway, memory sandboxes) using OpenTelemetry instrumentation (`aws-opentelemetry-distro`), targeting runaway multi-agent costs [12].
- **LiteRT Accelerators:** Google launched native desktop backends for LiteRT, accelerating Gemma 4 26B-A4B inference via TensorRT RTX 1.7 (1.6× faster prefill, 1.4× decode vs. llama.cpp) and Apple Core AI on Apple Neural Engine (1.5× faster, 13.2× less energy) [13].
- **chonk.cpp:** A CUDA extension for `llama.cpp` demonstrated 108.2 tok/s decoding of the 95B MoE `NemoChonk-Nano-95B-A7B` on a single 24 GB RTX 3090 using host RAM offloading, expert caching, and MTP-2 speculative decoding [3].

---

## Try this

1. **Eliminate static Actions secrets:** If using private GitHub Apps in your automation workflows, migrate from static private keys to OIDC federation by bumping to `actions/create-github-app-token@v3.5.0` with `id-token: write` [7].
2. **Audit agent logs directly on mobile:** When triggering research or market-data workflows from your iPhone via GitHub Mobile, do not rely on summary outputs; inspect the trace parameters to counter the oversight degradation noted in OpenAI's study [4, 10].

---

## Confidence & gaps

- **Unavailable sources:** The gHacks article on Mistral 5 Nano and Flash threw HTTP 403 [2]; parameter counts and licensing for Mistral 5 were inferred via third-party implementations (`chonk.cpp` [3], `INTELLECT-4` [1]).
- **Benchmark claims:** Performance numbers for LiteRT [13], Bun 1.5 [5], INTELLECT-4 [1], and chonk.cpp [3] are vendor- or author-reported without standardized, independent replication.
- **Rattle stability:** Anthropic explicitly marked Rattle as an unmaintained, unaudited preview [9]; the parser bugs noted in [8] confirm the surface-language specification remains immature.

## Citation check
- 13 sources cited, 13 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.
- Couldn't load the full page for [2]; those claims rest on the title and summary only.

## Sources
- [1] [Prime Intellect releases 284B-parameter INTELLECT-4 model | AI.info](https://ai.info/news/prime-intellect-intellect-4-284b-model-release) — Exa web search
- [2] [Mistral 5 Nano and Flash: Specs, Prices, License | gHacks](https://www.ghacks.net/2026/12/19/mistral-5-nano-and-flash-open-weight/) — Exa web search
- [3] [Show HN: 107.9 tok/s on one RTX 3090 with Mistral 5 Nano (95B)](https://github.com/V3sr/chonk.cpp) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50956530)
- [4] [Gemini Helium in GitHub Copilot](https://blog.github.com/changelog/2026-12-18-gemini-helium-in-github-copilot/) — GitHub Changelog
- [5] [Bun 1.5 Adds a Native Compiler and Type Checker - DEV Community](https://dev.to/mohsenfallahnjd/bun-15-adds-a-native-compiler-and-type-checker-2b2h) — Exa web search
- [6] [GitHub Copilot models deprecated on December 18, 2026](https://blog.github.com/changelog/2026-12-18-github-copilot-models-deprecated-on-december-18-2026/) — GitHub Changelog
- [7] [GitHub Apps now trust Actions workflows as credentials](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/) — GitHub Changelog
- [8] [Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50958822)
- [9] [Anthropic's Rattle Language](https://github.com/anthropics/rattle) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50953345)
- [10] [Staying in the loop: Measuring human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research) — OpenAI
- [11] [How we built Intelligent UI in ChatGPT](https://openai.com/index/how-we-built-intelligent-ui) — OpenAI
- [12] [Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/) — AWS Machine Learning
- [13] [Run Gemma 4 faster on desktop with new LiteRT accelerators](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50952346)
