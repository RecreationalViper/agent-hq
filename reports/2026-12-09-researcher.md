# Deep Researcher - 2026-12-09

## TL;DR

- **Edge reasoning & search vision:** ModelBest launched MiniCPM5-15B-A2.5B, achieving IMO/CMO gold scores on-device (up to 52 tps on iPhone) [2], while Google brought Nano Banana 3 image creation with transparent background support to Search [1].
- **Agent isolation & in-chat checkout:** AWS rolled out AgentCore payments (native in-chat checkout via Stripe/PayPal/Amazon Pay) [3] and production microVM sandboxing via Strands Box with Dogwood policies [4].
- **Cryptanalysis restrictions:** Anthropic and OpenAI jointly reported pre-quantum math vulnerabilities, prompting Anthropic to ban cryptographic attack research across Opus 5.5, Fable 5.2, and Mythos 5.2 [7, 8].

---

## Foundation & Vision Models

Google integrated **Nano Banana 3** into Search and Lens, focusing on instruction following, character consistency, and native transparent background generation [1]. Users can trigger generation directly in search prompts or via the Google Lens "Create" tool [1].

ModelBest and OpenBMB open-sourced **MiniCPM5-15B-A2.5B**, a native on-device agentic MoE (15B total parameters, 2.5B active per token) [2]. The model achieved gold-medal thresholds on the Chinese Mathematical Olympiad (123/126) and the International Mathematical Olympiad (32/42) [2]. Benchmarked on an iPhone 18 Pro Max, it decodes at 52 tokens/sec (sustaining 30 tokens/sec at ~3 GB RAM footprint) and integrates with frameworks like Claude Code and DeepSeek Harness via local runtimes (`llama.cpp`, Ollama) [2].

## Agent Infrastructure & Agentic Commerce

AWS announced **AgentCore payments** for conversational commerce [3]. Shoppers can complete transactions within chat threads using Stripe, PayPal, or Amazon Pay, eliminating external redirect drop-offs [3]. The protocol isolates payment credentials from the agent, requiring explicit buyer approval for cart authorizations, delayed charges on shipment, or Stripe-based pre-approved spend thresholds [3].

For agent runtime isolation, AWS introduced deployment tooling for **Strands Box on Amazon Bedrock AgentCore runtime** [4]. The framework provides layered defense: Firecracker microVMs per session, kernel-level Dogwood policy enforcement (intercepting commands, file access, and MCP tool calls), and out-of-band credential injection via an AgentCore gateway, preventing tool credentials from entering the microVM [4].

## Developer Environments & Pull Request Governance

GitHub deployed **Severity filters for GitHub Copilot code review** to general availability [5]. Repository admins can restrict automated PR review comments to "Show all", "Show medium and high", or "Show high only", mitigating review fatigue [5].

Microsoft released **VS Code 1.150**, turning the editor into a persistent agent runtime [6]. Copilot agents can now span multiple folders and Git repositories within a single session, survive editor restarts mid-task, and support session handoff to mobile devices via QR codes [6]. The build also includes SHA-256 Git repository support [6].

## Cryptanalysis Safeguards & Policy Restrictions

Anthropic and OpenAI issued a joint statement revealing that internal testing on unreleased frontier models exposed underlying mathematical weaknesses in legacy public-key internet cryptography (unrelated to NIST lattice standards) [7]. Both labs are accelerating infrastructure migration to post-quantum cryptography to early 2027 [7].

Concurrently, Anthropic updated its Usage Policy to ban using Claude to develop methods for breaking deployed cryptography or solving underlying security problems [8]. The safeguards are live on Claude Opus 5.5, Fable 5.2, and Mythos 5.2 (affecting <0.006% of Opus traffic) [8]. Anthropic noted potential false positives on pure number theory and computational complexity research [8].

## Agent Memory & Forecasting Research

New academic and open-source benchmarks emerged:
- **`recall-eval`**: A Hugging Face evaluation suite designed to benchmark agent memory retrieval accuracy [9].
- **TS-ICL v2**: A continuous foundation model targeting zero-shot time-series forecasting, imputation, and classification [10].
- **TimeH2O**: A foundation model for zero-shot probabilistic forecasting trained on temporal causal priors alongside real-world time-series data [11].

---

## Try this

1. **Cut PR noise**: If running Copilot reviews on your repositories, navigate to `Settings -> Copilot -> Code review` and switch the filter to **Show high only** to suppress low-priority style nits [5].
2. **Etsy product mockups**: Test Nano Banana 3 in Google Search/Lens for isolated sticker or product cutouts using its transparent background generation [1].

---

## Confidence & gaps

- **Thin sources**: The time-series papers (TS-ICL v2 [10], TimeH2O [11]) and Hugging Face's `recall-eval` [9] provided only truncated abstracts or directory metadata; precise trading-benchmark metrics cannot be confirmed without full papers.
- **Aggregators**: VS Code 1.150 details rely on a tech aggregator summary [6] rather than an official Microsoft changelog; verify mobile QR handoffs directly inside VS Code before relying on them.
- **High confidence**: Primary blog posts and official statements verify AWS AgentCore [3, 4], GitHub Copilot [5], and Anthropic/OpenAI cryptography releases [7, 8].

## Citation check
- 11 sources cited, 11 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [Create and edit images in Search with Nano Banana 3, our best image model yet.](https://blog.google/products-and-platforms/products/search/nano-banana-3-search/) — Google AI
- [2] [ModelBest and OpenBMB Release MiniCPM5-15B-A2.5B, the First On-Device Model to Reach Gold-Medal Level at Both the IMO an](https://www.prnewswire.com/news-releases/modelbest-and-openbmb-release-minicpm5-15b-a2-5b-the-first-on-device-model-to-reach-gold-medal-level-at-both-the-imo-and-the-cmo-302961386.html) — Exa web search
- [3] [AgentCore payments now supports agentic commerce, with Stripe, PayPal and Amazon Pay](https://aws.amazon.com/blogs/machine-learning/agentcore-payments-now-supports-agentic-commerce-with-stripe-paypal-and-amazon-pay/) — AWS Machine Learning
- [4] [Deploy AI agents with layered, policy-governed isolation using Strands Box on Amazon Bedrock AgentCore runtime](https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/) — AWS Machine Learning
- [5] [Severity filters for GitHub Copilot code review](https://blog.github.com/changelog/2026-12-09-filter-comments-by-severity-in-copilot-code-review-ga/) — GitHub Changelog
- [6] [Visual Studio Code 1.150 Is Out: Agents Span Repos, Survive Restart, and Work Anywhere](https://www.ntcompatible.com/story/visual-studio-code-1150-is-out-agents-span-repos-survive-restart-and-work-anywhere/) — Exa web search
- [7] [Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography) — Anthropic
- [8] [Updates to our Usage Policy and cyber safeguards for cryptanalysis](https://claude.com/changelog/cyber-safeguards-cryptanalysis) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50811208)
- [9] [Can Your Agent&apos;s Memory Find the Answer? Introducing recall-eval](https://huggingface.co/blog/recall-eval) — Hugging Face
- [10] [TS-ICL v2: A Continuous Time Series Foundation Model for Forecasting, Imputation and Classification](https://arxiv.org/abs/2612.13610v1) — arXiv (paper, abstract read)
- [11] [TimeH2O: A Foundation Model for Time Series Forecasting](https://arxiv.org/abs/2612.13597v1) — arXiv (paper, abstract read)
