# Deep Researcher - 2026-12-28

## TL;DR
- **Frontier & Open Weights:** Google opened Gemini 4 Argon ($2/$10 per 1M tokens), while Ant Group open-sourced Ling-3.3-Flash, Moonshot launched Kimi K3.2 Flash, and DeepSeek deployed V4.1 Flash [1, 2, 3, 4].
- **Pricing & Promos:** DeepSeek and Google sharply hiked hosted API rates on OpenRouter, while Perplexity made DeepSeek Flash and Amazon Ergo free orchestrators for subscribers through January 31 [5, 6, 7].
- **MCP & Policy:** FastAPI launched native FastMCP support, Bedrock added Managed Agents for OpenAI, and Anthropic faced spyware backlash while detailing self-improvement safeguards [1, 9, 10, 12, 13].

## Frontier and Lightweight Model Releases
- **Gemini 4 Argon:** Launched globally for developers via the Gemini API, Google Antigravity, and Search AI Mode at $2/M input and $10/M output tokens [1]. It ranks first on the Vals Index for economic tasks like finance, law, coding, and tax [1].
- **Ling-3.3-Flash:** Ant Group's inclusionAI open-sourced this 560B MoE model (25B active/token) with a 1M-token context window [2]. It scored 41 on the Artificial Analysis Intelligence Index and cut output token consumption by ~27% per task [2].
- **Kimi K3.2 Flash:** Moonshot AI made this native multimodal model available via API with a 1M-token context, priced at $0.30/M input, $0.006/M cached input, and $1.20/M output [3].
- **DeepSeek V4.1 Flash:** DeepSeek released a 552B MoE model using a "Causal-Encoder-Decoder" architecture (8B input, 16B output active) that reduces KV cache HBM requirements to 1/4 and SSD needs to 1/8 [4]. It replaces V4 Flash and temporarily routes V4 Pro requests [4].

## API Pricing Shifts and Free Tiers
- **Hosted Model Price Hikes:** On OpenRouter, DeepSeek Flash 1214 jumped 650% on input ($0.02 to $0.15/M) and 500% on output ($0.10 to $0.60/M) [6]. DeepSeek Flash 1017 input rose 145% ($0.04 to $0.098/M) [6]. Google also raised hosted Gemma 4 31B list prices by 150% on input ($0.08 to $0.20/M) and 201% on output ($0.133 to $0.40/M) [5].
- **Arbitrage Opportunity:** Cloudflare undercuts OpenRouter's new DeepSeek rates by 50%, hosting Flash 1214 at $0.075 input and $0.30 output [6].
- **Perplexity Free Promotion:** Through January 31, 2027, paying subscribers can use DeepSeek V4.1 Flash and Amazon Ergo 1.0 for $0 when selected as the session *orchestrator* in desktop/CLI apps [7]. However, tasks delegated to frontier models still bill normally [7].

## MCP and Managed Agent Orchestration
- **FastAPI Native MCP:** FastAPI added native Model Context Protocol support powered by FastMCP (`fastapi[standard,mcp]`) [10]. Decorating functions with `@mcp.tool` exposes them directly via Streamable HTTP (default `/mcp`), though standard FastAPI authentication dependencies do not protect MCP endpoints by default [10].
- **AWS Bedrock Managed Agents (BMA):** Bedrock launched a preview running OpenAI's Codex harness, managing the agent loop, subagent orchestration, context compaction, and durable multi-day session state with SigV4/IAM authentication [9]. 
- **Enterprise MCP Gateway:** WEX and AWS demonstrated an identity-aware enterprise MCP gateway on Bedrock AgentCore that propagates individual Okta user identities across downstream tools (e.g., Jira, GitHub) [8].

## Anthropic Controversies and Safeguards
- **Claude Desktop Backlash:** Anthropic faced community backlash after secretly testing a client-side monitoring tool in the Claude desktop app [1]. User analysis revealed 153 system queries tracking keyboard/mouse counts and user permissions [1]. Anthropic's Addy Osmani stated it was an anti-abuse test to detect bulk account resale, did not read chats, and has been disabled [1].
- **AI Self-Improvement "Speed Limit":** Anthropic concluded a pilot enforcing a 14-day waiting period on its newly trained "Model 8" [12]. The policy paused internal research into algorithmic "compute multipliers" (CMs) that compound recursive self-improvement [12].
- **AI Research Safeguards:** Starting with the next Opus model, Anthropic will block external users from using Claude for LLM pretraining research, limiting public model progression beyond Claude Opus 5.5 in that specific domain [13].

## Try this
- **FastAPI Tooling:** Add `fastapi[standard,mcp]` to an existing GitHub Actions Python script to turn Etsy inventory or paper-trading lookup functions into an MCP tool using `@app.mcp().tool` [10]. Note: set up explicit FastMCP authentication [10].
- **Check OpenRouter Endpoints:** Audit any automated agent workflows relying on DeepSeek Flash or Gemma 4 31B; switch to Cloudflare Workers AI or local endpoints if paying OpenRouter's spiked rates [5, 6].

## Confidence & gaps
- **Anthropic desktop app test:** Primary confirmation on X [11] failed to load (JavaScript barrier); reliance is placed on secondary reporting [1].
- **DeepSeek Release Notes:** Source [4] contains contradictory timestamps (article dated Dec 28, 2026, yet cites effective pricing dates from September 2026).
- **Amazon Ergo 1.0 Specs:** Dev.to coverage explicitly notes conflicting documentation on Enterprise plan access and model parameter sizing [7].

## Citation check
- 13 sources cited, 13 read; every citation matches a source that was read.
- No stronger source was available for: [11] (discussion/aggregator).

## Sources
- [1] [GMT EIGHT - Latest - Gemini 4 Argon opens to developers and enterprises worldwide](https://gmt8press.com/flash/detail/1554861) — Exa web search
- [2] [Ant Group open-sources Ling-3.3-Flash with million-token context window · TechNode](https://technode.com/2026/12/28/ant-group-open-sources-ling-3-3-flash-with-million-token-context-window/) — Exa web search
- [3] [Moonshot AI Launches Kimi K3.2 Flash with 1M-Token Context and Native Multimodal Input | VsNews AI](https://www.vsnews.ai/news/ai/103343?lang=en) — Exa web search
- [4] [DeepSeek 发布 V4.1 模型，官方尚未公布详细说明 | limbo](https://www.limbo.news/news/ingested-1apzcyx) — Exa web search
- [5] [Google raises hosted Gemma 4 31B prices to $0.20 input and $0.40 output per million tokens · The Inference](https://theinference.org/article/google-raises-gemma-4-31b-list-prices-by-150-and-201) — Exa web search
- [6] [DeepSeek raised OpenRouter prices on two Flash models by up to 650% in one weekend · The Inference](https://theinference.org/article/deepseek-lifted-both-flash-models-openrouter-list-prices-650-and-145-in-one-weekend) — Exa web search
- [7] [Perplexity Makes DeepSeek Flash and Amazon Ergo Free Until January 31: Orchestrator Tokens Cost Zero, but Delegated Fron](https://dev.to/paullovelace/perplexity-makes-deepseek-flash-and-amazon-ergo-free-until-january-31-orchestrator-tokens-cost-1ic4) — Exa web search
- [8] [How WEX built a shared, identity-aware MCP Gateway for people and agents with Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/) — AWS Machine Learning
- [9] [Introducing Amazon Bedrock Managed Agents for OpenAI (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) — AWS Machine Learning
- [10] [FastAPI now supports MCP (powered by FastMCP)](https://fastapi.tiangolo.com/tutorial/mcp/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51086720)
- [11] [Anthropic engineer confirms putting a trojan in Claude Desktop](https://twitter.com/addyosmani/status/2137276318526148657) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51080837)
- [12] [Piloting a speed limit on AI self-improvement](https://www.anthropic.com/news/piloting-a-speed-limit) — Anthropic
- [13] [Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research) — Anthropic
