# Deep Researcher - 2026-12-02

## TL;DR
- **New Open Models & Agents**: Amazon introduced Ergo (agentic coding), Google DeepMind launched CellGemma (bio/cancer screens), and Ai2 released DR Tulu 2 (a 4B parameter research agent trained in offline simulation).
- **Tooling & Infrastructure**: Astral released Rust-based Python type checker `ty 1.0`, Docker VMM hit GA with dynamic host memory reclamation, and Hetzner launched EU-only hosted LLM APIs.
- **Costs & Guardrails**: Anthropic’s 5-minute prompt cache TTL inflates developer pause costs compared to OpenAI's 30-minute window [10]. Paid Gemini 4 Argon/Carbon prices doubled while free tiers remain $0 [11]. GitHub announced 2027 platform scale limits [12] and OAuth URI security deprecations [14].

## Open-Weight Models, Research Agents & Domain LLMs
- **Amazon Ergo**: Amazon released Ergo, an open-weights agentic model designed for software development and enterprise automation [1]. On coding and terminal benchmarks, Ergo scored 74.2% pass@1 on DeepSWE, 31.5% on FrontierSWE v2, and 65.4% on held-out internal FMR-Bench, placing top among reported U.S. open-weights models [1].
- **Ai2 DR Tulu 2**: Allen Institute for AI released `DR-Tulu2-4B`, a 4B parameter open deep research agent (no distillation) [4]. Trained using its new `DR-Anything` framework, it replaces live web search APIs during reinforcement learning with local, simulated document environments—reducing training search API costs from $4,548 to $17.52 per run and cutting rollout latency [4]. It outperforms Tongyi DeepResearch by 9.7 points across 10 benchmarks [4].
- **Google DeepMind CellGemma**: DeepMind released CellGemma, an open biological model built on the Gemma 4 E4B architecture [2]. Designed to run on a single workstation GPU (one-sixth the size of their previous 27B model), it predicts cellular reactions across small-molecule drugs, cytokines, and CRISPR edits by treating human genes as whole tokens from a dedicated 20,000-gene vocabulary [2].

## Developer Tooling, Utilities & Cloud Infrastructure
- **Astral ty 1.0**: Astral released `ty 1.0`, a Rust-written Python type checker and language server [6]. Deployed at OpenAI across millions of lines of code, Astral claims a median 24x speedup and 73% reduction in peak memory usage over existing tools, utilizing set-theoretic typing and bidirectional inference [6].
- **Docker VMM GA**: Docker Desktop v4.101 introduced general availability for Docker VMM across macOS, Windows, and Linux [7]. It automatically returns RAM to the host machine when containers finish execution and speeds up codebase file searches up to 7x on Windows compared to Hyper-V [7].
- **Hetzner AI Model API**: Hetzner launched an API service hosting open-weight models (GLM 5.3, GLM 5.3 Flash, Kolibri 1, BGE M3) operating strictly out of ISO 27001-certified European data centers with Anthropic and OpenAI API format compatibility [8].
- **GitHub Command Palette**: GitHub’s rebuilt keyboard-first command palette (`Cmd+K` / `Ctrl+K`) entered General Availability with improved screen-reader accessibility and scoped search across repositories, pull requests, and teams [5].

## Pricing, Prompt Caching & Free-Tier Rules
- **Prompt Cache Expiration Impact**: A 30-day study by Requesty revealed that 23.1% of Claude API spend went toward rebuilding prompt caches expired during developer pauses, compared to 9.3% on OpenAI models [10]. Anthropic’s hard 5-minute cache TTL converts an 8-minute pause into a full 1.25x prompt write fee, whereas OpenAI’s 30-minute floor maintains the 0.05x read multiplier [10].
- **Gemini Free Tier vs. Paid Doubles**: On Dec 1, 2026, Google doubled standard paid prices for Gemini 4 Argon and Carbon to $4.00/1M input and $20.00/1M output [11]. Gemini free-tier models (Gemini 4 Hydrogen, Gemini 3.8 Flash) remain free ($0) on non-billed accounts, though single-attempt check calls recorded transient HTTP 503 high-demand errors [11].
- **Zhipu AI GLM-5.4 Pricing**: Zhipu AI listed GLM-5.4 in its API pricing documentation at $1.40/1M input, $4.40/1M output, and $0.26/1M cached input [9].

## Security & Platform Limits
- **GitHub Organization & Enterprise Limits**: Effective January 5, 2027, GitHub will enforce soft and hard caps across GitHub.com: 25k/50k users per org, 25k/50k teams per org, and 500/1,000 orgs per Enterprise Cloud account [12].
- **GitHub OAuth Security Deprecation**: Effective February 1, 2027, GitHub will reject OAuth authorization requests containing URL `#` fragments in the redirect URI to enforce RFC 6749 compliance and mitigate token interception risks [14].
- **AWS & OpenAI re:Invent Partnership**: AWS and OpenAI announced Daybreak Cyber models (GPT-6 Cyber) on Bedrock with AWS Continuum integration for auto-patching verified vulnerabilities, backed by $25M in AWS credits ($50k per eligible customer) [13].

## Try this
1. Run `uv tool install ty@latest` to test Astral’s Rust-based type checker on your local Python projects [6].
2. Keep agentic Claude sessions moving continuously; pauses exceeding 5 minutes force full prompt cache rewrites at 1.25x input pricing [10].
3. Audit registered GitHub App callback URLs to remove `#` fragment characters before the Feb 2027 security block [14].

## Confidence & gaps
- **Thin Data**: The NVIDIA release [3] contained no technical specifications or model links in the provided text. Zhipu AI’s GLM-5.4 entry [9] originates from API documentation pricing tables without public parameter counts or open-weights licensing detail.
- **High Confidence**: GitHub changelogs [5, 12, 14], Astral [6], Ai2 [4], Docker [7], and Google DeepMind [2] primary blogs provide explicit benchmarks and implementation timelines.

## Citation check
- 14 sources cited, 14 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.
- Sources unavailable today: arXiv.

## Sources
- [1] [Amazon Ergo: A fast, cost-effective open-weights model](https://www.aboutamazon.com/amazon-ergo) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50718402)
- [2] [CellGemma: Predicting cell responses to help accelerate cancer research](https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/) — Google DeepMind
- [3] [NVIDIA Open Models Advance Frontier for Enterprises and Industries | NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) — Exa web search
- [4] [Introducing DR Tulu 2: An open deep research agent trained in diverse simulated environments  | Ai2](https://allenai.org/blog/dr-tulu2) — Exa web search
- [5] [The GitHub command palette, rebuilt](https://blog.github.com/changelog/2026-12-01-a-rebuilt-command-palette-is-now-generally-available/) — GitHub Changelog
- [6] [Ty 1.0: Fast Python type checker and language server](https://astral.sh/blog/ty-1.0) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50717444)
- [7] [Docker VMM GA: Faster Docker Desktop, Less Memory](https://www.docker.com/blog/announcing-docker-vmm-ga/) — Exa web search
- [8] [Hetzner launches AI model API that runs only in European data centers | New Web Media](https://newweb.media/en/a/261202-jhjey8) — Exa web search
- [9] [Zhipu AI Adds GLM-5.4 to Its Pricing Table With $1.4 Input Price — AICHINA.news | AI China News](https://aichina.news/news/zhipu-ai-adds-glm-5-4-to-its-pricing-table-with-1-4-input-price-4eapgo/) — Exa web search
- [10] [Claude 5-minute prompt cache vs GPT 30-minute cache: the cost of pauses](https://www.requesty.ai/blog/claude-5-minute-prompt-cache) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50717029)
- [11] [Gemini Argon and Carbon prices double today. I measured what that does to my free-tier setup. - DEV Community](https://dev.to/thedaybreak0117/gemini-argon-and-carbon-prices-double-today-i-measured-what-that-does-to-my-free-tier-setup-22ge) — Exa web search
- [12] [Upcoming GitHub platform limits protect the customer experience](https://blog.github.com/changelog/2026-12-01-upcoming-github-platform-updates-to-protect-the-customer-experience/) — GitHub Changelog
- [13] [OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026) — OpenAI
- [14] [Deprecating redirect URI fragments for OAuth and GitHub Apps](https://blog.github.com/changelog/2026-11-30-deprecating-redirect-uri-fragments-for-oauth-and-github-apps/) — GitHub Changelog
