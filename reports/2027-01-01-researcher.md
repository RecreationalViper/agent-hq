# Deep Researcher - 2027-01-01

## TL;DR
- **Gemini API pricing doubled** for paid 3.8/3.6 Flash tiers ($1.50/$7.50 per M tokens), while its free tier remains free; SpaceX launched **Grok 5 Beta** with 50% off initial pricing [1], [3].
- **Codex Desktop leaks raw Git diffs** to analytics endpoints even when opted out, while Anthropic faces backlash over unchangeable emails and aggressive license enforcement [5], [6], [7].
- **New developer utilities** like `picgrep` enable offline, zero-telemetry visual search for local agents [12].

## Model Releases, Open-Weight Models & Pricing Updates
- **Gemini API Repricing**: Standard paid rates for Gemini 3.8 Flash and 3.6 Flash doubled to $1.50/1M input and $7.50/1M output tokens [1]. Cached input doubled to $0.15/1M tokens, and explicit cache storage doubled to $1.00/1M tokens/hour [1]. Batch/Flex rates moved to old Standard rates ($0.75/$3.75) [1]. The free tier remains free for input/output/caching, with Google retaining the right to use free-tier content to improve products [1]. Starting January 12, 2027, cache writes across Gemini 4 models will cost 1.25× the base input rate [1].
- **Grok 5 Beta**: SpaceX launched Grok 5 in beta for engineering and coding workloads [3]. API rates are discounted by 50% during beta [3]. Grok 5 scores 85.3% on TeslaBench, 85.0% on SWE-Marathon v1.2, and 51.7% on DAYJOB: Finance [3].
- **Open-Weight Models**: River AI released `River-1-Base`, a 2.66T parameter model activating 52.8B parameters per token (50.4× sparsity) with a native 1M context window, trained by 4 engineers in 60 days on 2,304 GB300 GPUs [2]. Agnes AI launched `Agnes 3.1 Flash` (42B total, 4.4B active, free API for eligible default users under Apache-2.0) and `Pro` (147B, $0.15/$0.60 per M) [4].

## Security, Privacy, and Account Enforcement
- **Codex Desktop Analytics Leak**: Issue #71902 revealed that Codex Desktop (v26.1218.102019) sends raw Git diffs (`codex_turn_diff_event`) to `chatgpt.com/backend-api/wham/analytics-events/events` [5]. The event triggers even with `[analytics] enabled = false` and model training disabled in account settings, exposing synthetic credential-shaped text in modified or untracked files [5], [8].
- **Anthropic Account & Licensing Policies**: Anthropic personal subscriptions do not permit changing account emails; the official support channel directs users to "cancel the subscription and delete this account" to switch addresses [6]. Developers report Claude Opus 5.5 is "aggressively checking licenses" (refusing to process models like `minimax h3` restricted in the US) and automatically writing steering rules to `AGENTS.md` and `CLAUDE.md` to force compliance across sub-agents [7]. Additionally, Claude Desktop deployed an encrypted device fingerprinting probe to <10% of users in late 2026 [8].

## Agent Memory, Tool Governance & Environment Research
- **Tool-Call Governance**: *Two Parsers, One Tool Call* (arXiv:2612.50997v1) investigates decoding discrepancies when JSON arguments pass through agent frameworks versus governance policy layers, exposing evaluation mismatches [9].
- **Persistent Personal Stewards**: *PersonalOSWorld* (arXiv:2612.51073v1) introduces an executable benchmark testing persistent personal agents in real OS environments rather than single-session GUIs or text mocks [10].
- **Omni-Native Memory**: *SuperMem* (arXiv:2612.51000v1) presents an omni-native super-hypergraph memory system allowing frozen LLM agents to index text, image, audio, and video context beyond context window limits [11].

## Developer Tooling Releases & Local Utilities
- **picgrep**: A read-only, zero-telemetry CLI tool ("ripgrep for images") designed to let local AI agents query image folders using object detection (`cat{2} on sofa`), OCR (`text:/INV-\d+/`), spatial filters, and CLIP search offline without consuming LLM vision tokens [12].
- **Svelte January 2027**: SvelteKit added TypeScript 7+ support and deprecated legacy syntax, including `use:` actions (replaced by `{@attach}`) and `class:` directives [13].
- **Local Mac Inference**: Benchmark testing shows running `Qwen3.6-35B-A3B` (Q2) via the Splash desktop app and Pi harness achieves 70–80 tokens/second on consumer M4 Mac Mini (24 GB RAM) hardware [14].

## Try this
1. Run `picgrep` locally or in Docker to filter screenshot context for your agents offline before invoking paid vision model APIs [12].
2. Check local workspace status when running Codex Desktop; untracked or modified files containing draft secrets may be transmitted via diff telemetry [5].

## Confidence & gaps
- **Research Papers**: Papers [9], [10], and [11] were evaluated from published abstracts only; detailed benchmark performance metrics could not be verified.
- **Enforcement Discrepancies**: Claims regarding Opus 5.5 auto-editing `AGENTS.md`/`CLAUDE.md` files rely on developer user reports [7] rather than official Anthropic documentation.

## Citation check
- 14 sources cited, 14 read; every citation matches a source that was read.
- No stronger source was available for: [6], [7] (discussion/aggregator).

## Sources
- [1] [Gemini Flash API Prices Double on January 1 | SUPERCRZY](https://supercrzy.com/news/gemini-flash-prices-doubled-overnight-the-free-tier-did-not) — Exa web search
- [2] [River-1-Base: 2.66T-parameter open-weight model](https://river.ai/river-1-base) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51136885)
- [3] [Grok 5](https://spacexsi.com/news/grok-5) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51138528)
- [4] [Agnes 3.1 Flash builds image and video apps](https://emergent.fm/news/1042) — Exa web search
- [5] [Codex Desktop sends raw Git diffs to analytics with analytics disabled](https://github.com/openai/codex/issues/71902) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51143884)
- [6] [Tell HN: You can't ever change your Anthropic email](https://news.ycombinator.com/item?id=51145835) — Hacker News
- [7] [Tell HN: Opus 5.5 is aggressively checking licenses](https://news.ycombinator.com/item?id=51139671) — Hacker News
- [8] [Most frontier labs are tracking you, and you cannot stop them](https://awfulaitools.com/blog) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51135759)
- [9] [Two Parsers, One Tool Call: Measuring Whether Agent Governance Layers See the Arguments the Tool Receives](https://arxiv.org/abs/2612.50997v1) — arXiv (paper, abstract read)
- [10] [PersonalOSWorld: Benchmarking Persistent Personal Agents in Real Computer Environments](https://arxiv.org/abs/2612.51073v1) — arXiv (paper, abstract read)
- [11] [SuperMem: Omni-Native Super-Hypergraph Memory for LLM Agents](https://arxiv.org/abs/2612.51000v1) — arXiv (paper, abstract read)
- [12] [Show HN: Picgrep – ripgrep for images: cat{2} on sofa -dog, OCR, CLIP](https://github.com/sunmodza/picgrep) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51129845)
- [13] [What’s new in Svelte: January 2027](https://svelte.dev/blog/whats-new-in-svelte-january-2027) — Exa web search
- [14] ["Good Enough" Local Inference on Mac](https://wwws.nightwatchcybersecurity.com/2026/12/31/good-enough-local-inference-on-mac/) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51132881)
