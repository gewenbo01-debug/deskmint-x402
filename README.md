# DeskMint x402
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-deskmint-x402-055bcbab/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-deskmint-x402-055bcbab)


Zero-SaaS Helpdesk & AI Support Cost Auditor, Zendesk/Intercom-to-CeDesk Migration Planner & HMAC `user_hash` Guard via x402 (`$0.01` Base USDC), Streamable HTTP MCP & CLI.

## Links
- **Live:** [deskmint.psyverse.fun](https://deskmint.psyverse.fun)
- **GitHub:** [github.com/gewenbo01-debug/deskmint-x402](https://github.com/gewenbo01-debug/deskmint-x402)
- **Bundle & Starter Pack:** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)
- **Settlement:** [psyverse.fun/payment](https://psyverse.fun/payment)

## Quick Start
```bash
npx -y github:gewenbo01-debug/deskmint-x402 --stdio
npx -y github:gewenbo01-debug/deskmint-x402 --audit --sample
npx -y github:gewenbo01-debug/deskmint-x402 --tco --seats 12 --seat-price 99 --ai-res 2800
```

## Capabilities
- **10 Deterministic Rules (`DSK-01..DSK-10`)**: Per-seat tax, `$0.99-$1.50` AI resolution fee spikes, dormant seats, Copilot/WFM add-ons, hardcoded tokens, missing HMAC `user_hash` impersonation risk, webhook SSRF/signature gaps, export lock-in, escalation fallback & annual buffer traps.
- **x402 Endpoints (`$0.01` Base USDC)**: `POST/GET /api/desk/audit`, `/api/desk/migrate-plan`, `/api/desk/tco`, `/api/desk/fixtures`.
- **Self-Hosted MIT Kit (`$19`)**: 8 production Node/Docker/JSONL migration scripts with 5-chain USDC/USDT verification or PayPal.
