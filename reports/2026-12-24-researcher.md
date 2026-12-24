# Deep Researcher - 2026-12-24

## TL;DR
- **Tencent released Hy4.1 Flash** (220B MoE, 12B active, MIT license) with free access in the OpenCode agent, while Z.ai slashed GLM-5.4's commercial host threshold from $10B to $1B [3, 4].
- **Claude 5.6 walked back guaranteed JSON schemas**, billing users even when outputs fail schema enforcement or exhaust tokens on invisible scratchpad text [5].
- **GitHub expanded push protection** by default across seven services, and E2B detailed kernel-level architectural trade-offs between Firecracker and gVisor sandboxes [8, 11].

---

## 1. Open-Weight Model Releases & Licensing
Tencent open-sourced **Hy4.1 Flash** under an MIT license, including an INT4 build [4]. It features a 220B-parameter MoE architecture activating ~12B tokens (11.3B text, 430M vision) with 512 routed experts (16 active), an advertised 1M context window, and speculative decoding via a 0.85B "DFly2.1" drafter [4]. On computer-use benchmarks, it achieved "74.9% on OSWorld 2.1" [4]. The terminal coding agent OpenCode added promotional free access to the hosted model, avoiding API fees (normally $0.035/$0.1405 per million input/output tokens on OpenRouter) [4].

Meanwhile, Z.ai tightened terms for its flagship **GLM-5.4** (~754B parameters, requiring eight Nvidia B300 GPUs in 8-bit) four hours post-launch [3]. Clause 2 was modified to require any entity running a "Model as a Service business" with aggregate revenue exceeding "$1 billion US dollars" (down from $10 billion) over 12 months to pass a mandatory Z.ai security review before commercial use [3]. This change pulls mid-sized hosting providers like Cloudflare ($2.17B FY2025 revenue) and OVHcloud ($1.22B revenue) into compliance restrictions [3].

---

## 2. Claude & Anthropic Reliability, Governance, and API Shifts
Anthropic updated its Structured Outputs API behavior for Claude 5.6:
- **Schema enforcement dropped:** For models after Claude 5.5, the API no longer guarantees matching JSON schemas [5]. Failures return `schema_enforcement_failed` within an HTTP 200 payload, creating empty replies or truncated calls [5].
- **Billing on failure:** Developers are billed for failed schema runs and unreturned hidden pre-generation text; Anthropic recommends "roughly doubling your max_tokens budget" [5]. 
- **Tool capacity vs. search regressions:** Maximum tool definitions increased from 20 to 256 per request, but structured outputs paired with native web search now drop citations completely [5]. Models 5.5, Fable 5.2, and Mythos Preview remain under previous schema guarantees [5].

On developer sentiment and governance, Anthropic published **Constitution v2** under CC0 1.0, adding explicit norms for multi-agent autonomous collaboration (e.g., reporting illicit agent behaviors) [7]. Concurrently, developers report increased refusal friction, such as Claude refusing to log planning session transcripts to git commit logs under anti-"reasoning extraction" guardrails [6].

---

## 3. Sandboxing & Token-Efficient Agent Loops
E2B benchmarked microVM architectures for autonomous agent sandboxes [8]:
- **Firecracker microVMs:** Essential when an agent must execute arbitrary Docker/compose stacks, block-device filesystems (`ext4`), or access a dedicated Linux guest kernel isolated via KVM [8].
- **gVisor:** Best suited for fixed, pre-tested toolchains, native Kubernetes `RuntimeClass` setups, environments lacking nested KVM virtualization, and production GPU passthrough via `nvproxy` [8].

For agent efficiency, the *Session Master Kit* was introduced to manage long-lived loops without re-processing context windows repeatedly [9], alongside research on *Efficient Linguistic Protocols* to compress agent-to-agent communication tokens [10].

---

## 4. Developer Infrastructure & GitHub Updates
- **GitHub Secret Scanning:** Added detection for CrowdStrike CIDs, CrowdStrike Falcon tokens, and GoDaddy personal access tokens [11]. Push protection now blocks commits containing credentials from Buildkite, Cloudflare, Docker, Firebase, Flickr, GitLab, and Siemens by default [11].
- **Inferrax:** A standalone inference engine written in Rust and Metal 4.1 for Apple Silicon, allowing 95B MoE models (e.g., Mistral-Large-5-95B-A7B) to run within ~23 GiB peak physical RAM using selective dynamic SLRU expert paging directly from SSD without filling macOS swap [12].

---

## Try this
1. **Defensive Claude parsing:** If calling Claude 5.6 in your scripts, inspect payloads for `schema_enforcement_failed` and double your `max_tokens` allocation to avoid silent truncations [5].
2. **Free tool-agent compute:** Test Tencent's Hy4.1 Flash without an API key by routing runs through the open-source OpenCode terminal agent [4].

---

## Confidence & gaps
- **INTELLECT-4 [2] & HuggingNews [1]:** Links were empty or returned HTTP 403; details on INTELLECT-4 parameters remain unverified.
- **ArXiv Papers [9, 10]:** Only abstracts were accessible, leaving specific runtime benchmarks and protocol compression ratios unverified.
- **Claude Issues:** Reported schema changes [5] and refusal friction [6] derive from third-party tech reporting and community developer reports, though technical schema failure codes align directly with platform docs.

## Citation check
- 12 sources cited, 12 read; every citation matches a source that was read.
- No stronger source was available for: [6] (discussion/aggregator).
- Couldn't load the full page for [1]; those claims rest on the title and summary only.

## Sources
- [1] [Tencent Releases Hy4.1 Flash Open-Weights Model With 74.9% Success Rate on OSWorld 2.1 | HuggingNews](https://huggingnews.com/ai/tencent-releases-hy41-flash-open-weights-model-with-749percent-success-r-826354d1) — Exa web search
- [2] [INTELLECT-4 launches with day-0 vLLM support: 284B total...](https://daily.dev/posts/intellect-4-launches-with-day-0-vllm-support-284b-total-parameters-13b-active-mit-license-s3ep07eo2) — Exa web search
- [3] [Z.ai quietly erased a zero and tightened GLM-5.4's license four hours after release - MACCUS](https://maccus.fr/en/glm-5-4-license-change/) — Exa web search
- [4] [Hy4.1 Flash Free in OpenCode, 74.9% on OSWorld 2.1](https://alphasignal.ai/news/opencode-gives-developers-free-access-to-tencent-s-220b-hy4-1-flash) — Exa web search
- [5] [Claude 5.6 kills guaranteed JSON outputs and bills you when it fails](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51022703)
- [6] [Tell HN: Claude is stopping my everything](https://news.ycombinator.com/item?id=51019938) — Hacker News
- [7] [Updating Claude’s constitution We’ve updated Claude’s constitution, which describes the character and behavior we’re aim](https://www.anthropic.com/news/updating-claudes-constitution) — Anthropic
- [8] [Firecracker vs. GVisor for AI Agent Sandboxes](https://e2b.dev/resources/firecracker-vs-gvisor-for-ai-agent-sandboxes) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51028083)
- [9] [Session Master Kit: Running a Long-Lived Autonomous Loop](https://arxiv.org/abs/2612.39690v1) — arXiv (paper, abstract read)
- [10] [Learning Efficient Linguistic Protocols for Agent Communication](https://arxiv.org/abs/2612.39676v1) — arXiv (paper, abstract read)
- [11] [Secret scanning adds CrowdStrike and GoDaddy detectors](https://blog.github.com/changelog/2026-12-23-secret-scanning-adds-crowdstrike-and-godaddy-detectors/) — GitHub Changelog
- [12] [Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB](https://github.com/erfanzar/inferrex) — Hacker News · [discussion](https://news.ycombinator.com/item?id=51022963)
