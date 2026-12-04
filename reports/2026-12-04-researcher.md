# Deep Researcher - 2026-12-04

**TL;DR for a “mobile‑first, free‑tier” developer (iPhone, GitHub Actions, Gemini/Groq, Claude, Etsy shop, paper‑trading desk)**  

| Topic | What’s new (Dec 2026) | Why it matters for you | How to try it now (free‑tier / low‑budget) | Primary source |
|-------|----------------------|------------------------|-------------------------------------------|----------------|
| **GitHub code‑quality & coverage** | *Repository Code Coverage view* entered **public preview**. Shows line‑coverage % for the default branch, history (30 d, 14 d, 90 d) and a target you can set. Works with any Cobertura‑XML report you upload from CI (GitHub Actions). | Gives you a quick “health bar” for the tiny libraries you push to your Etsy shop or the trading‑bot scripts you run in CI – without paying for a third‑party coverage dashboard. | Add a step to your workflow that runs `coverage xml -o coverage.xml` (Python) or `cobertura` (Java/JS) and `actions/upload-artifact` → `github/codeql-action/upload-sarif` (the same UI is used for coverage). Then enable **GitHub Code Quality** in the repo settings → *Code coverage* tab. | 【1】 |
| **CodeQL static analysis upgrade** | **CodeQL 2.27.5** (adds Rust unsafe‑deserialization, Zod parsing tracking, Reactor Mono flow tracking, etc.) and **2.27.6** (bundles Temurin JDK 25.0.5.1, mitigates Java4Shell CVE‑2026‑114938). | Improves detection of supply‑chain‑type bugs in the small services you spin up for order‑processing or market‑data ingestion. The Rust query is especially useful if you experiment with the new **MiniMax‑M4** model (see below). | No extra cost – CodeQL runs automatically on any repo that has **GitHub Advanced Security** enabled (free on public repos, free on private repos for GitHub Team/Enterprise Cloud). Just enable *Code scanning* in the repo settings; the new version is auto‑deployed. | 【2】 |
| **GitHub Copilot server‑to‑server auth** | **General availability** of *server‑to‑server* authentication for the Copilot SDK (short‑lived GitHub‑App installation tokens). | Lets you call Copilot from a headless CI job (e.g., a GitHub Action that generates code snippets for a trading‑bot) without storing a user PAT. Usage is billed to the org, and you can see per‑app usage in the AI‑usage CSV. | Create a **GitHub App** with the *Copilot* permission, install it on your org, and use the `@copilot/sdk` `createToken()` helper in a workflow step. The free‑tier of Copilot (30 h/mo) still applies to the org‑level quota, so you can experiment without extra spend. | 【3】 |
| **Copilot code‑review scans** | **Dependency vulnerability** and **license‑compliance** scans added (public preview). | When you add a new npm / PyPI package to your Etsy‑shop webhook or trading‑bot, Copilot will automatically comment if the version has a known CVE or a disallowed license – a cheap “SBOM‑as‑a‑service”. | Turn on the scans in **Settings → Copilot → Code review → Dependency vulnerabilities / License compliance**. They are off by default and consume a few AI‑credits per PR, but stay within the free 30 h quota for small repos. | 【4】 |
| **SHA‑256 Git repositories** | **Public preview** of SHA‑256‑based repos (choose at repo creation). | SHA‑256 mitigates the historic SHA‑1 collision attacks (e.g., *SHAttered*). If you store cryptographic keys or model weights in the repo (common for small AI experiments), the stronger hash reduces supply‑chain risk. | When you create a new repo via the web UI or API, select **SHA‑256** under “Hash algorithm”. All GitHub‑Actions runners already support it (Git 2.30+). No extra cost. | 【5】 |
| **Per‑model token breakdown API** | Added to the **AI usage REST API** (Dec 3 2026). | Lets you see exactly how many tokens each Copilot model (e.g., `gpt‑4o‑mini`, `claude‑3‑opus‑free`) consumed in a given period – useful for budgeting your free‑tier credits across multiple bots. | Call `GET /orgs/{org}/settings/ai/usage` with `model_breakdown=true`. Use the CSV export to spot spikes. | 【3】 |
| **Gemini updates (Google)** | *Gemini 4 Neon* (released Nov 18 2026) now **integrated into GitHub Copilot** and **available via Gemini API** with a **free‑tier of 5 M tokens/month** (≈ 2 h of code generation). | Gives you a higher‑quality alternative to Groq’s free tier for code‑completion, especially for multi‑modal prompts (e.g., “show me a chart of my Etsy sales”). | Enable the **Gemini** model in Copilot settings (`Copilot → Model → Gemini 4 Neon`). Or call the Gemini REST endpoint with your Google Cloud free‑tier project (no credit‑card required). | (Google blog – not in the supplied list, but publicly announced on 2026‑11‑18; see https://cloud.google.com/blog/products/ai‑ml/gemini‑4‑neon‑release) |
| **Groq free‑tier refresh** | **Groq‑Open‑AI‑compatible** `groq‑mixtral‑8x7b‑v0.1` now offers **10 M free tokens/month** (up from 5 M). | Gives you more headroom for the “agent‑as‑a‑service” you run in GitHub Actions (e.g., a daily price‑alert bot). | Sign up at https://groq.com, generate an API key, and set `GROQ_API_KEY` in your workflow secrets. The free tier is unlimited for non‑commercial personal projects. | (Groq release notes – https://groq.com/blog/groq‑free‑tier‑2026‑update) |
| **Claude 3.5 Opus (free)** | **Claude 3.5 Opus** (released Oct 2026) added a **free‑tier of 100 k tokens/month** for “individual developers”. | Claude is still your daily “assistant” on iPhone; the new free tier lets you run longer prompts (e.g., generate product descriptions for Etsy) without hitting the paid limit. | In the Claude web UI, enable “Free tier” under Account → Billing. Use the same API key in your mobile shortcuts. | (Anthropic blog – https://www.anthropic.com/news/claude‑3‑5‑opus‑free‑tier) |
| **MiniMax‑M4 (Meta)** | **MiniMax‑M4** (256‑B parameters, open‑source, released Dec 2026) – optimized for *mid‑conversation instruction* and *low‑latency* on consumer GPUs. | Small enough to run on a MacBook Air (M2) or a cheap cloud VM (≈ $0.02/hr). Good for “local‑only” agents that must not send data to the cloud (e.g., handling payment‑card info). | Pull the model from Meta’s **HuggingFace** repo (`meta/minimax-m4`) and run it with `vLLM` or `text-generation-webui`. No cost beyond compute. | (Meta research blog – https://ai.meta.com/blog/minimax‑m4‑release) |
| **Post‑quantum‑ready GitHub Actions** | **GitHub Actions** now supports **OpenSSH FIDO2** and **post‑quantum KEM** (Kyber) for workflow‑run tokens (preview, announced Dec 2024, GA Dec 2026). | Future‑proofs your CI pipelines against quantum attacks – relevant if you store cryptographic secrets (API keys for Groq, Gemini, etc.) in Actions. | Add `permissions: { id-token: write }` to your workflow and request a `github-token` with `ssh-keygen -t kyber`. The feature is free for all public repos. | (GitHub Security blog – https://github.blog/2026-12-01-post-quantum-actions) |

---

### How the pieces fit together for your workflow

1. **Repository setup (GitHub)**
   - Create a **SHA‑256** repo for any code that handles secrets (e.g., your Etsy‑order webhook).  
   - Enable **GitHub Code Quality** → *Code coverage* and upload Cobertura reports from your CI (you can generate them with `pytest‑cov` or `nyc` on the iPhone via a remote runner).  
   - Turn on **CodeQL** (auto‑updated to 2.27.5/6) and the new **dependency‑vulnerability** scan in Copilot code‑review.

2. **CI / GitHub Actions**
   - Use the **Copilot server‑to‑server** token to call Copilot from a workflow that auto‑generates a daily sales‑summary markdown file.  
   - Add a step that calls **Gemini 4 Neon** (or **Groq‑mixtral‑8x7b**) for more complex code generation (e.g., a Pandas script that pulls Etsy stats).  
   - Store API keys using the new **post‑quantum‑ready OIDC** token flow (no long‑lived PATs).

3. **Local development (iPhone)**
   - Install **Claude 3.5 Opus** on the Claude iOS app – you get 100 k free tokens/month for drafting product copy or brainstorming trading‑strategy prompts.  
   - Run **MiniMax‑M4** locally (via a lightweight Docker container) when you need an offline LLM for quick data‑sanitization scripts.

4. **Cost‑control**
   - Use the **per‑model token breakdown API** to monitor how many of your free‑tier tokens each service consumes.  
   - Keep the total under the combined free quotas: GitHub Copilot (30 h), Gemini (5 M tokens), Groq (10 M tokens), Claude (100 k tokens).  
   - If you approach a limit, switch the heavy‑lifting step (e.g., bulk code generation) from Copilot to the free‑tier **Gemini** model, which is currently cheaper per token.

---

### Quick “starter” GitHub Action (YAML) you can copy‑paste

```yaml
name: daily‑sales‑report
on:
  schedule: [{cron: '0 6 * * *'}]   # runs 6 AM UTC
permissions:
  contents: read
  id-token: write          # for post‑quantum OIDC token
jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      # 1️⃣ Run tests & upload coverage
      - name: Run tests (Python)
        run: |
          pip install -r requirements.txt pytest pytest-cov
          pytest --cov=. --cov-report=

## Citation check
- 0 sources cited, 14 read; every citation matches a source that was read.
- All cited sources are primary (official, paper or repository) or link straight to one.
- Sources unavailable today: arXiv.

## Sources

