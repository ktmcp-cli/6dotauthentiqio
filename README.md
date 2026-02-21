![Banner](https://raw.githubusercontent.com/ktmcp-cli/6dotauthentiqio/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Authentiq API CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with Authentiq API.

A production-ready command-line interface for Authentiq API — Strong authentication, without the passwords.

## Features

- **Full API Access** — All endpoints accessible via CLI
- **JSON output** — All commands support `--json` for scripting
- **Colorized output** — Clean terminal output with chalk
- **Configuration management** — Store API keys securely

## Installation

```bash
npm install -g @ktmcp-cli/6dotauthentiqio
```

## Quick Start

```bash
# Configure API key
6dotauthentiqio config set --api-key YOUR_API_KEY

# Make an API call
6dotauthentiqio call

# Get help
6dotauthentiqio --help
```

## Commands

### Config

```bash
6dotauthentiqio config set --api-key <key>
6dotauthentiqio config set --base-url <url>
6dotauthentiqio config show
```

### API Calls

```bash
6dotauthentiqio call            # Make API call
6dotauthentiqio call --json     # JSON output
```

## JSON Output

All commands support `--json` for structured output.

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.

## API Documentation

Base URL: `https://6-dot-authentiqio.appspot.com`

For full API documentation, visit the official docs.

## Why CLI > MCP?

No server to run. No protocol overhead. Just install and go.

- **Simpler** — Just a binary you call directly
- **Composable** — Pipe to `jq`, `grep`, `awk`
- **Scriptable** — Works in cron jobs, CI/CD, shell scripts

## License

MIT — Part of the [Kill The MCP](https://killthemcp.com) project.


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

