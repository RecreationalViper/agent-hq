# Deep Researcher - 2026-12-25

## TL;DR

- **Google doubles Gemini 3.8/3.6 Flash API pricing** on January 1, 2027 to $1.50/M input and $7.50/M output, while keeping the data-logging free tier [2].
- **Agent harnesses face new security and mobility shifts**: arXiv exposes "Cross-Carrier Composition Attacks" across MCP, skills, and memory [5], while open-source client *Alma* brings multi-agent harnesses directly to iOS via TestFlight [7].
- **Core tooling upgrades**: Nitro v3 reaches stable on pure Web standards [10], Prisma ORM 8 launches with breaking query safety changes [9], and Ruby 4.1.0 ships production ZJIT and post-quantum crypto [8].

---

## 1. Open-Weight Models and API Pricing

- **Tencent Hy4.1 Flash**: Tencent released open weights and an INT4 quantized build on Hugging Face, claiming performance gains in "editing presentations, processing documents, and handling spreadsheets" [1].
- **Neutrino-2**: Fermion Research published a 26.4B reasoning model compressed to 4.8 GB (sub-2-bit) using a looped architecture [3]. It reportedly retains "98.8% of the official release's accuracy" across 9 benchmarks, hits 102.1 tok/s on an Apple M5 MacBook Air, and fits a 131k context in 6.3 GB of RAM with Fermion-KV compression [3].
- **Gemini API Price Hikes**: On January 1, 2027, Google doubles Gemini 3.8 Flash and 3.6 Flash pay-as-you-go prices to $1.50/M input and $7.50/M output tokens [2]. Legacy calls to `gemini-2.5-pro` are already routed to 3.8 Flash rates [2]. On January 12, Google introduces a 1.25× input surcharge to write text to context caches across Gemini 4 models [2]. The free tier remains, but Google notes it "uses content sent there to improve its products" [2].

## 2. Agent Harness Developments and Security

- **Alma Harness (Mobile-first)**: Open-source project *Alma* launched a client/harness orchestrating Claude Code, Codex, and pi agents, featuring an iOS TestFlight build, local memory, and MCP support [7]. 
- **Copilot for JetBrains**: Added cron triggers for scheduled automations, interactive MCP elicitation forms in-chat, and an enterprise setting where "enabling sandbox... now disables the local harness" [11].
- **Harness Security Vulnerabilities**: Research into pluggable harnesses revealed *Cross-Carrier Composition Attacks* [5], demonstrating that combining independently benign MCP tools, skills, and memory carriers can expose novel multi-vector attack surfaces [5].

## 3. Major Framework Releases and Developer Tooling

- **Nitro v3**: Rebuilt on standard Web APIs, reducing core dependencies to 6 (5.8 MB install) [10]. It wraps lightweight runtimes (Hono, Elysia, H3), deploys to edge environments, and powers Vercel’s Workflow Server, cutting median workflow event latency from 150 ms to 70 ms [10].
- **Prisma ORM 8**: Generally available for PostgreSQL [9]. Crucially eliminates silent drops for undefined inputs: `where({ id: undefined }).deleteAll()` is now rejected instead of wiping tables [9]. Requires `where(all())` for full-table writes and adds WebSocket support to Prisma Compute [9].
- **Ruby 4.1.0**: Promoted ZJIT to production, cut Rails memory usage by 16% on `railsbench`, enabled per-Ractor local garbage collection, and added default post-quantum cryptography (ML-KEM, ML-DSA) support [8].

## 4. Research: Financial Modeling, Self-Improvement, Fast Generation

- **Financial World Models**: *Learning to Trade Efficiently with Financial World Models* investigates whether learning world dynamics outperforms direct policy learning under fixed compute budgets for market prediction and portfolio optimization [13].
- **Agent Self-Improvement (RSI)**: Two papers tackle harness evolution: *RSI-Galaxy* formalizes internalizing and scaling scaffolds (prompts, context, tools) [6], while *RSIBench* benchmarks whether LLM agents can recursively evaluate and improve their own harnesses [12].
- **Fast Diffusion Generation**: *CDLM-Solver* demonstrates continuous diffusion language models generating 1,000 tokens in 16 denoising steps via probability-flow ODE improvements [14].

---

## Try This

1. **Audit Gemini GitHub Actions**: Check your workflow configs for `gemini-2.5-pro` or Flash models. Avoid passing private store sales or trading logs to the Gemini free tier, as Google uses free-tier inputs for training [2].
2. **Test Agent Orchestration on iOS**: Install the *Alma* TestFlight beta (`alma.now`) to monitor external Claude/MCP coding runs directly from your iPhone without running local desktop compilers [7].

---

## Confidence & gaps

- **Thin arXiv data**: Citations [5], [6], [12], [13], and [14] were only accessible via title and truncated abstracts. Specific empirical baselines and trading returns from [13] remain unverified.
- **Failed sources**: Source [4] failed to load due to JavaScript blocking on X/Twitter; the reported Opus SFT protein sequence removal could not be reviewed.
- **Provider claims**: Neutrino-2 benchmark scores [3] and Nitro v3 performance metrics [10] come directly from vendor release material rather than independent third-party replications.

## Citation check
- 14 sources cited, 14 read; every citation matches a source that was read.
- No stronger source was available for: [4] (discussion/aggregator).

## Sources
- [1] [Tencent Releases Weights for AI Model Hy4.1 Flash | ForkLog](https://forklog.com/en/tencent-releases-weights-for-ai-model-hy4-1-flash/) — Exa web search
- [2] [Google doubles Gemini Flash API prices in January](https://www.slate.co.il/en/news/2026-12-25-google-doubles-gemini-flash-api-prices-in-january) — Exa web search
- [3] [Neutrino-2: Frontier 26B Reasoning in 4.8 GB](https://www.fermionresearch.com/research/neutrino-2/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51033885)
- [4] [Opus had silently removed full protein sequences from our mutation SFT data](https://twitter.com/wufang40615703/status/2136311263143874671) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51046440)
- [5] [Cross-Carrier Composition Attacks: A Novel Attack Surface in Pluggable LLM Agent Harnesses](https://arxiv.org/abs/2612.41397v1) — arXiv (paper, abstract read)
- [6] [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](https://arxiv.org/abs/2612.41368v1) — arXiv (paper, abstract read)
- [7] [yetone/alma: AI agent harness and the GUI client for herdr on macOS, Windows, Linux, iPhone and Android](https://github.com/yetone/alma) — GitHub (new & rising repos)
- [8] [Ruby 4.1.0 Released](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51049178)
- [9] [Prisma ORM 8 is generally available | Changelog](https://www.prisma.io/changelog/2026-12-25) — Exa web search
- [10] [Nitro v3 Goes Stable: The Server Framework Behind Nuxt, Rebuilt on Web Standards · FounderMag](https://foundermag.co/launches/nitro-v3/) — Exa web search
- [11] [Automations cron trigger and more in Copilot for JetBrains](https://blog.github.com/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/) — GitHub Changelog
- [12] [RSIBench: Can AI Agents Improve Their Own Harnesses?](https://arxiv.org/abs/2612.41450v1) — arXiv (paper, abstract read)
- [13] [Learning to Trade Efficiently with Financial World Models](https://arxiv.org/abs/2612.41421v1) — arXiv (paper, abstract read)
- [14] [CDLM-Solver: Continuous Diffusion Language Models Can Generate One Thousand Tokens in 16 Steps](https://arxiv.org/abs/2612.41338v1) — arXiv (paper, abstract read)
