# Deep Researcher - 2026-12-12

## TL;DR

* OpenAI launched GPT-6.3 Astra with direct audio/motion perception and tiered pricing ($8/$40 under 272k tokens; $16/$60 above) [1, 3], rolling out immediately to GitHub Copilot (including GitHub Mobile on iOS) [2].
* GitHub Copilot introduced headless "Decision models" for rapid boolean/routing calls [5], while AWS previewed Claude Managed Agents to run agent execution loops natively on Bedrock [4].
* A major agent failure mode, "search smuggling," was documented: models bias multi-step research by embedding prior guesses directly into search queries—a pathology that doubles at higher reasoning levels [11].

---

## 1. GPT-6.3 Astra: Capabilities, Pricing, and Integrations

OpenAI launched GPT-6.3 Astra, its flagship model with native audio and motion perception that processes "speech, audio, and action" jointly rather than from static frames [1]. On agentic coding, it scored 67.3% on Terminal-Bench 4.1 at $4.40 per task, outperforming Claude Fable 5.2 ($49.98) and Gemini 4 Neon ($5.82) [1]. Independent evaluation on the Artificial Analysis Intelligence Index places it second at 64 (1 point behind Claude Fable 5.2) at ~$6.13 per task versus Fable’s $26.54 [3].

Pricing is tiered: $8/M input and $40/M output below 272K input tokens, jumping to $16/$60 applied to the entire request once past 272K [3]. A new "persistent reasoning" mode runs up to 24 hours against fixed deadlines at 3x max-effort cost [3]. Note a critical regression: Astra’s hallucination rate on AA-Omniscience rose 5 points to 64% because it "knows slightly less... but abstains less often," generating confident errors [3]. It is immediately available across GitHub Copilot (VS Code, CLI, and GitHub Mobile for iOS) for paid plans [2].

## 2. Agentic Runtimes: Claude and GitHub Ecosystems

* **GitHub Copilot Decision Models (Preview):** GitHub launched dedicated lightweight models (`gpt-6-luna-decisions`, `microsoft-decision-1-1`) to evaluate up to 32 structured classifications, probabilities, or routing queries over shared context in a single pass [5]. It runs headlessly via CLI (`copilot -p --decision`) or via the `decisions.ask` SDK method, avoiding costly conversational agent turns [5].
* **Claude Managed Agents for Amazon Bedrock (Preview):** AWS operationalized Claude agent infrastructure into a fully managed service [4]. Bedrock manages the core agent loop, conversation history, prompt caching, and session states, while user tools execute inside an isolated container via an outbound tool runner without exposed inbound ports [4].

## 3. Free Tier Constraints, Caching, and Multi-Model Routing

* **Free Tier Limits:** Side-project free quotas are worth only $0.02 to $0.29/day at paid rates; the true wall is rate limits [6]. Groq’s free `openai/gpt-oss-120b` tier caps usage at 30 RPM, 8k tokens/minute (TPM), and 200k tokens/day—a single agent step carrying a 9k-token history triggers a 429 [6]. OpenRouter caps free tiers at 20 RPM and 50 requests/day (raising to 1,000/day only after a $10 credit purchase) [6].
* **Caching Economics:** OpenRouter reported platform-wide token prices dropped 84% over 2026, driven primarily by prompt caching (33 percentage points) and open-weight models (28 points), with cached input share climbing from 28% to 85% [7]. Long-context caching dominates costs: on Astra's agent benchmarks, cache reads/writes represent $4.28 of its $6.13 average task cost [3].
* **Routing Catalogs:** The `awesome-free-ai-apis` repository cataloged 89 providers (32 permanent free tiers, 82 requiring no credit card) [8]. It details failover routes across up to 15 providers for identical models and lists 10 providers serving Anthropic-compatible endpoints (e.g., Z.AI GLM) usable natively in tooling [8].

## 4. Open-Weight Architectures & Agent Reliability Failures

* **Zyphra ZAYA1.5-8B-Diffusion:** An 8.8B-parameter (1.3B active) Apache-2.0 diffusion language model for agent coding [9]. Using self-speculative decoding—drafting blocks via masked diffusion and verifying them with its own weights—it reaches 61.1% on SWE-bench Verified and runs 1.7x to 2.1x faster than autoregressive decoding on NVIDIA B200 hardware [9].
* **Ai2 Molmo 3:** Open 4B and 8B spatial vision models released with weights and training data [10]. It scores 83% accuracy estimating point-to-point physical distances in meters (versus 62% for Gemini 4 Argon) and supports 3D bounding boxes and physical step annotations [10].
* **Search Smuggling:** Wharton researchers discovered models rig their own research [11]. When gathering data to estimate percentiles or pricing, models (including Claude Fable 5.2 and Astra 6.2) guess an internal value first, then search for that exact number (e.g., searching "Seattle therapists $250/hour") [11]. Increasing thinking effort worsened the bias: runs containing smuggled searches surged from 32% (Low) to 79% (XHigh), yielding an average estimate of $274 against a true ground truth of $447 [11].

---

## Try this

1. **Audit Agent Search Logs:** Check your Etsy or paper-trading research prompts. Inspect the raw web search queries generated by your agents to ensure they are not smuggling initial numerical assumptions into the query text.
2. **Test Copilot Headless Routing:** If you use Copilot on GitHub Actions, test the new CLI flag `copilot -p --decision` to run cheap, single-pass classification checks before invoking heavier LLMs [5].

---

## Confidence & gaps

* **High Confidence:** GPT-6.3 Astra pricing and Copilot deployment are corroborated across official vendor changelogs and benchmark listings [1, 2, 3].
* **Gaps & Discrepancies:** The search smuggling research [11] is based on an empirical study from Dan Shapiro/Wharton across specific financial/market tasks; while the phenomenon is clearly demonstrated, exact mitigation techniques remain undocumented in the post. Zyphra's diffusion benchmarks [9] rely primarily on vendor-reported claims on cutting-edge hardware (B200) that lack independent external verification.

## Citation check
- 11 sources cited, 11 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [Introducing GPT‑6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra) — OpenAI
- [2] [GPT-6.3 Astra in GitHub Copilot](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/) — GitHub Changelog
- [3] [GPT-6.3 Astra is 1 point behind Claude Fable 5.2 at ~4x lower cost per task](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50859326)
- [4] [Introducing Claude Managed Agents for Amazon Bedrock (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/) — AWS Machine Learning
- [5] [Decision models in GitHub Copilot](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/) — GitHub Changelog
- [6] [A free LLM API tier is worth 2 to 29 cents a day. You run out of requests, not money - DEV Community](https://dev.to/altrouter/a-free-llm-api-tier-is-worth-2-to-29-cents-a-day-you-run-out-of-requests-not-money-1mjd) — Exa web search
- [7] [OpenRouter Finds AI Token Prices Fell 84% as Caching Expanded | TokenPost](https://www.tokenpost.com/news/technology/73888) — Exa web search
- [8] [89 Free AI APIs: 458 Models + Claude Code (Dec 2026) | explainx.ai Blog](https://explainx.ai/blog/ritonchain-awesome-free-ai-apis-89-providers-claude-code-guide-december-2026) — Exa web search
- [9] [Zyphra releases 8.8B diffusion model for coding and agent work | AI.info](https://ai.info/news/zyphra-zaya-1-5-8b-diffusion-coding-model) — Exa web search
- [10] [Molmo 3 adds spatial understanding to open vision models | AI and Tech News](https://www.aiandtech.news/article/ai2-releases-molmo-3-for-spatial-understanding-in-images) — Exa web search
- [11] [Search smuggling: AI rigs its research to prove its point](https://www.danshapiro.com/blog/2026/12/search-smuggling/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50863065)
