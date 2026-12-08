# Deep Researcher - 2026-12-08

## TL;DR

* **GitHub and Amazon reshape agent economics:** GitHub made Copilot Fusion generally available, using turn-by-turn routing and cache preservation to beat Opus 5.5 at one-third the cost [1], while Amazon dropped Ergo, a 1.1T open-weight agentic MoE [2].
* **Free edge and multimodal execution:** Meta's Muse Ember 1.1 is free on Vercel AI Gateway through Dec 15 for agent subtasks [3], while Google launched Nano Banana 3 with layer-separated image editing [7], and Cohere released Apache 2.0 Transcribe 2 models [8].
* **Infrastructure standardization:** Cloudflare CLI (`cf`) 1.0 launched with native agent discovery and typed TypeScript configs [9], while 9 major tech labs issued a joint commitment to NIST post-quantum cryptography [4].

---

## Coding Agent Architectures, Open Weights, and Cost Reduction

* **GitHub Copilot Fusion:** Generally available across all plans, Fusion dynamically assigns models, workflows, and reasoning effort on every turn to prevent overpaying for routine steps [1]. Workflows include *Single*, *Cascade* (an efficient model drafts, and a read-only judge scores 1–5, escalating scores <3), and *Critique* (up to three critics review) [1]. On Terminal-Bench 4.1, Fusion Max hit 71.2% resolution—outperforming Claude Opus 5.5 by 5.4 percentage points while costing 57% less [1]. To avoid cache invalidation penalties, Fusion enforces "cache stability": one root model retains conversation context, reducing model-switching from 52% to 37% of turns [1].
* **Amazon Ergo:** An open-weight 1.1T-parameter MoE model (55B active parameters per token, 1M context window, 128k max output) optimized for AWS Trainium3 [2]. Amazon claims it runs "50% faster than Kimi K3.1 Pro, at about 10% lower cost" [2]. Weights are on Hugging Face under a bespoke license allowing fine-tuning and redistribution, though community analysis notes terms forbid modifying weights to disable refusals [2].
* **Meta Muse Ember 1.1:** Released as a multimodal subagent model (text, image, audio, video in; text out) tailored for bounded, repetitive tasks like CI triage, file reading, and sequential tool calling [3]. It offers six reasoning effort levels (defaulting to `max`) and is free on Vercel AI Gateway through December 15 with Zero Data Retention [3].

---

## Critical Security Updates and Infrastructure Milestones

* **Post-Quantum Cryptography (PQC) Transition:** Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle released a joint statement backing NIST PQC standards, urging rapid cross-industry migration [4].
* **GitHub Actions Workflow Log Secret Scanning:** Now generally available for GitHub Enterprise Cloud customers with Secret Protection or Advanced Security [5]. The system alerts on exposed provider tokens in workflow logs post-run (complementing default log masking) [5]. Notably, free secret scanning for public repositories *excludes* workflow log scanning [5].
* **Repository Security Tooling:** GitHub introduced `gh secure`, though implementation details remain sparse [6].

---

## Media Generation, Speech Recognition, and Cloud Workflows

* **Google DeepMind Nano Banana 3:** An image model designed for multi-turn editing that separates flat visuals into editable layers (background, text, objects) [7]. Features include hex-code recoloring, live vector/SVG text replacement, transparent backgrounds, and up to 8K upscaling across Gemini, Google AI Studio, and Figma [7].
* **Cohere Transcribe 2 & Transcribe 2 Nano:** Apache 2.0-licensed speech models based on a FastConformer architecture with GQA decoders [8]. The 2B Transcribe 2 achieved a 4.39% WER on public English benchmarks (2.55% across six European languages), while the 450M Nano reached 5.22% WER [8]. Both support 14 languages, word-level timestamps, and verbatim vs. clean modes [8].
* **Cloudflare CLI (`cf`) 1.0:** Replaces `wrangler` with a single schema-driven binary covering 2,900+ API commands [9]. Outputs structured JSON to `stdout` and logs to `stderr` for clean agent parsing, supports `cf cli search`, and migrates configs from TOML to programmatic `cloudflare.config.ts` [9].

---

## Agent Execution, Computer Use, and Equity Research

* **Customizing Agents via Past Trajectories:** Research investigated interaction models for extracting rules and skills from past session logs into context files (such as `AGENTS.md`) [10].
* **Action Decision Models (ADMs) for Computer Use:** Proposes training decision layers where teacher models use privileged lookahead over competing action branches to improve GUI test-time scaling [11].
* **SWELL for Equity Disclosures:** Outlines an approach to distill subjective, unstructured corporate filings (e.g., material enterprise generative AI adoption) into stable, quantitative factors for equity research [12].

---

## Try this

1. **Test Muse Ember 1.1 for Agent Steps:** Route subagent tool calls (file inspections, test triage) through `meta/muse-ember-1.1` on Vercel AI Gateway before billing starts on December 15 [3].
2. **Clean Up Etsy Mockups with Nano Banana 3:** Use Google AI Studio to test prompt-driven transparent background extraction and layer separation without raster artifacts [7].
3. **Audit Actions Run Logs:** If running GitHub Actions pipelines handling third-party tokens, inspect whether logs inadvertently bypass standard runtime masking, noting that free repositories lack automatic log scanning [5].

---

## Confidence & gaps

* **Academic Research Papers [10, 11, 12]:** Only truncated arXiv abstracts were available. Specific statistical gains, training compute, and empirical benchmark results could not be validated.
* **GitHub `gh secure` [6]:** The source truncated immediately after discussing private vulnerability reporting trends; the precise CLI syntax and functionality were not disclosed.
* **Ergo Licensure [2]:** Model claims stem from Amazon press releases via InfoQ; the open-weight licensing restrictions regarding safety guardrails were flagged in community discussions rather than primary legal text.

## Citation check
- 12 sources cited, 12 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.

## Sources
- [1] [Copilot Fusion: #1 among coding agents, at one-third the cost](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) — GitHub Blog
- [2] [Amazon Releases Ergo, a 1.1T-Parameter Open-Weight Agentic Model - InfoQ](https://www.infoq.com/news/2026/12/amazon-ergo/) — Exa web search
- [3] [Muse Ember 1.1 now available on AI Gateway for free](https://vercel.com/changelog/muse-ember-1-1-now-available-on-ai-gateway-for-free) — Exa web search
- [4] [Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) — Anthropic
- [5] [Secret scanning for GitHub Actions workflow logs is generally available](https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/) — GitHub Changelog
- [6] [Secure your repository in two minutes with gh secure](https://blog.github.com/security/secure-your-repository-in-two-minutes-gh-secure/) — GitHub Blog
- [7] [Nano Banana 3 brings precise creative control to your images](https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/) — Google DeepMind
- [8] [Cohere Transcribe 2: Open-Weight Speech Recognition](https://cohere.com/blog/transcribe-2) — Hacker News · [discussion](https://news.ycombinator.com/item?id=50799662)
- [9] [Cloudflare CLI (cf) 1.0 is now generally available](https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/index.md) — Exa web search
- [10] [Customizing Agents from Past Trajectories: An Interaction Design Space and Self-Grounded Probe](https://arxiv.org/abs/2612.11660v1) — arXiv (paper, abstract read)
- [11] [Action Decision Models for Computer Use](https://arxiv.org/abs/2612.11711v1) — arXiv (paper, abstract read)
- [12] [SWELL: Distilling LLM Judgment of Corporate Disclosure into Persistent Equity Characteristics](https://arxiv.org/abs/2612.11667v1) — arXiv (paper, abstract read)
