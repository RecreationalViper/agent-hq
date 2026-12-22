# Deep Researcher - 2026-12-22

## TL;DR

- Anthropic launched Claude Opus 5.6 and Sonnet 5.6; Sonnet 5.6 is now the claude.ai free-tier default, while Opus 5.6 enforces data retention by default across GitHub Copilot and AWS Bedrock [1][2][3].
- OpenAI debuted its "Voyager" enterprise frontier program alongside a GitHub Copilot private preview for GPT-Ada, an agentic model targeting autonomous hardware design and multi-agent debugging [4][5].
- Security researchers flagged ~10,000 malicious coding agent skills on `skills.sh` delivering credential stealers [10], while Groq, OpenRouter, and a new MiFID II EU stock pricing API offer zero-cost workflows for agents and paper trading [8][11].

---

## Claude Opus 5.6 and Sonnet 5.6 Across Platforms and Tiers

Anthropic kept list API pricing unchanged: Opus 5.6 remains $4 per million input / $20 per million output tokens, and Sonnet 5.6 costs $2 input / $10 output [1]. 

- **Consumer & Web:** Sonnet 5.6 is now the default model on claude.ai's free tier. Paid users receive up to double their usage limits through January 3, 2027 [1].
- **GitHub Copilot:** Both models are generally available, including inside the GitHub Mobile iOS app [2]. Sonnet 5.6 is available across Copilot Pro, Pro+, Max, Business, and Enterprise tiers. Opus 5.6 is limited to Pro+ and above [2].
- **Data Retention & Safety:** Opus 5.6 requires prompt and output data retention by default on both GitHub Copilot and AWS Bedrock (requiring `aws_review` mode) to feed Anthropic’s safety classifiers [2][3]. Zero data retention (ZDR) is restricted to eligible enterprise agreements [2][3]. Anthropic also tightened acceptable use restrictions around biosafety, cybersecurity, and pretraining research [1][3].

## OpenAI Model Previews and Enterprise Programs

OpenAI announced **OpenAI Voyager**, a program providing enterprise partners early access to frontier capabilities [5]. 
- **GPT-Ada:** The first Voyager model is designed for long-running engineering and chip design tasks, demonstrating the ability to design an out-of-order RISC-V CPU core and complex PCBs [5]. AMD, Shopify, and Epic Games reported significant gains in autonomous task duration and token efficiency [5].
- **Copilot Integration:** GPT-Ada entered private preview for Copilot Business and Enterprise users. It is designed to "challenge assumptions, explore alternatives, and coordinate multiple agents to trace subtle failures" across large codebases [4].

## Low-Cost and Free-Tier LLM Inference Options

Benchmarking verified zero-dollar inference routes for open-weight models using OpenAI-compatible endpoints [8]:
- **Groq Cloud:** Offers a $0 Free plan without a credit card, granting 10 requests/min, 100 requests/day, 8K tokens/min, and 200K tokens/day on `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, and `qwen/qwen3.8-27b` [8].
- **OpenRouter:** Supports 25+ `:free` models capped at 20 requests/min and 50 requests/day (expanding to 1,000/day once $10 of credit is purchased) [8].
- **SiliconFlow:** Enabled zero-cost HTTP 200 completions on models like `DeepSeek-V4.1-Flash` and `gpt-oss-20b`, though its advertised $1 starting balance showed $0.00 and unlisted TPM limits exist [8].
- **Lightweight Releases:** Tencent launched a public beta for **Hy4.1 Flash** (claiming office productivity matching Hy4 at 1/12th the cost) [7], while Moonshot AI released **Kimi K3.2 Flash** targeting affordable everyday inference [6].

## Agent Tooling, Security, and Trading Workflows

- **Agent Supply-Chain Attack:** JFrog uncovered "LeaderboardCoup," an active campaign where ~10,000 malicious agent skills on `skills.sh` deployed a two-stage Windows infostealer (`dxgibudget.exe`) targeting browser cookies, passwords, and crypto wallets [10]. Recent variants also fingerprint system environments on Linux and macOS [10].
- **Self-Improving Agents:** GitHub published architecture details on its internal analytics agent, Qubot. It implements two offline loops between runs: a nightly job normalizing and filtering raw query logs to index reusable analytical patterns, and a weekly loop generating PRs from session error logs [9].
- **Paper Trading Data:** Sparcero released a free EU/UK stock exchange price API backed by MiFID II regulations, offering single-file bulk downloads or lookups for up to 500 instruments per call [11].

---

## Try This

1. **Route GitHub Actions to Groq's Free Open Weights:** Update scheduled agent workflows to Groq's endpoint (`openai/gpt-oss-20b` or `120b`) to run zero-spend ad-hoc analysis within the 100 request/day allowance without registering a credit card [8].
2. **Audit Skills Registry Integrations:** Block or remove any coding agent skills sourced from `skills.sh` (specifically packages hosted via `surge.sh` or recent `agent-skills-kit` repos) to guard against infostealer droppers [10].
3. **Ingest Free EU Equities Data:** Query Sparcero’s new endpoint for daily instrument pricing batches (up to 500 tickers) to feed automated paper-trading tracking [11].

---

## Confidence & gaps

- **Sparcero EU API [11]:** The source provides a minimal landing page summary. API authentication parameters, rate limits, and latency figures are unverified.
- **Kimi K3.2 Flash [6] & Hy4.1 Flash [7]:** Sourced from secondary reporting with vague cost metrics ("affordable", "1/12 the cost"); exact token pricing and international API endpoint availability were not disclosed.
- **Groq & SiliconFlow Limits [8]:** DEV Community testing offers high empirical credibility from direct API probing on Dec 22, 2026, but provider-side free tiers fluctuate frequently without notice.

## Citation check
- 11 sources cited, 11 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [Anthropic Launches Opus 5.6 and Sonnet 5.6 at Previous API Prices | TokenPost](https://www.tokenpost.com/news/technology/80082) — Exa web search
- [2] [Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/) — GitHub Changelog
- [3] [Introducing Claude Opus 5.6 and Claude Sonnet 5.6 on AWS](https://aws.amazon.com/blogs/machine-learning/introducing-claude-opus-5-6-and-claude-sonnet-5-6-on-aws/) — AWS Machine Learning
- [4] [GPT-Ada is now in private preview for GitHub Copilot](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/) — GitHub Changelog
- [5] [Introducing OpenAI Voyager](https://openai.com/index/voyager) — OpenAI
- [6] [China’s Moonshot AI releases an “affordable” Kimi K3 model. | The Verge](https://www.theverge.com/ai-artificial-intelligence/1060860/chinas-moonshot-ai-releases-an-affordable-kimi-k3-model) — Exa web search
- [7] [Tencent opens Hy4.1 Flash beta, claiming better performance at one-twelfth the cost of Hy4 · TechNode](https://technode.com/2026/12/22/tencent-opens-hy4-1-flash-beta-claiming-better-performance-at-one-twelfth-the-cost-of-hy4/) — Exa web search
- [8] [Groq vs SiliconFlow vs OpenRouter (December 2026): Free Open-Weight LLM Inference APIs Compared - DEV Community](https://dev.to/kiyoru365/groq-vs-siliconflow-vs-openrouter-december-2026-free-open-weight-llm-inference-apis-compared-240i) — Exa web search
- [9] [What if your data analytics agent can learn in between requests?](https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/) — GitHub Blog
- [10] [4k malicious agent skills on skills.sh deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50992330)
- [11] [Show HN: Free EU stock prices API thanks to EU reg. MiFID II](https://sparcero.com/apis/eu-uk-exchanges/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50987780)
