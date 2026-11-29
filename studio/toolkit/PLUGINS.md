# Claude plugins (anthropics/claude-plugins-official)

`.claude/settings.json` registers the official marketplace. Every Claude Code session that opens this repo offers to install these plugins:

| Plugin | Why |
|---|---|
| frontend-design | Store and site pages (`skills/web/SKILL.md` still rules) |
| commit-commands | Branch, commit and pull-request flow from AGENTS.md |
| code-review | Reviews other teams' PRs before merging |
| claude-md-management | Keeps CLAUDE.md and AGENTS.md tidy |

**Not enabled, on purpose:**
- **hyperframes:** its skills are already in `.claude/skills/`.
- **exa, firecrawl, canva, adobe-for-creativity, notion, github:** these need API keys. Claude already reaches them through claude.ai connectors.
- **discord:** see below.

Add another plugin with `"<name>@claude-plugins-official": true` under `enabledPlugins`. The full list is in the marketplace's `.claude-plugin/marketplace.json`.

## Discord bridge (talking to Claude from Discord)
The Discord plugin is a *channel*: it forwards Discord messages into a running Claude Code session, and Claude replies in Discord.
- It only works while Claude Code runs on a computer with [Bun](https://bun.sh).
- It does not work in the claude.ai app or cloud sessions.
- The studio agents' own posts don't need it: they use `discord.mjs` webhooks from GitHub Actions.

Setup, on a computer:
1. In the [Discord Developer Portal](https://discord.com/developers/applications), create an app and a bot. Turn on **Message Content Intent** and copy the bot token.
2. Under OAuth2 → URL Generator, pick the `bot` scope with permissions to view, send and read history. Open the generated URL and add the bot to the Studio HQ server.
3. In Claude Code, run `/plugin install discord@claude-plugins-official`, then `/discord:configure <token>`. The token stays on that computer, never in this repo.
4. Restart with `claude --channels plugin:discord@claude-plugins-official`.
5. DM the bot, then approve the pairing code with `/discord:access`.
