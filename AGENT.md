# AGENT.md — Authentiq API CLI for AI Agents

This document explains how to use the Authentiq API CLI as an AI agent.

## Overview

The `6dotauthentiqio` CLI provides access to the Authentiq API API.

## Prerequisites

```bash
6dotauthentiqio config set --api-key <key>
```

## All Commands

### Config

```bash
6dotauthentiqio config set --api-key <key>
6dotauthentiqio config set --base-url <url>
6dotauthentiqio config show
```

### API Calls

```bash
6dotauthentiqio call            # Make API call
6dotauthentiqio call --json     # JSON output for parsing
```

## Tips for Agents

1. Always use `--json` when parsing results programmatically
2. Check `6dotauthentiqio --help` for all available commands
3. Configure API key before making calls
