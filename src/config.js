export const PORT = Number(process.env.PORT || 3000);
export const SERVICE_ID = "io.github.gewenbo01-debug/deskmint-x402";
export const SERVICE_NAME = "DeskMint x402";
export const SERVICE_VERSION = "1.0.0";
export const CANONICAL_URL = "https://deskmint.psyverse.fun";
export const HUB_URL = "https://sovereign-ai.psyverse.fun";
export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_URL = "https://paypal.me/gewenbo888/19";
export const GITHUB_REPO_URL = "https://github.com/gewenbo01-debug/deskmint-x402";
export const GLAMA_CONNECTOR_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/deskmint-x402";
export const GLAMA_BADGE_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/deskmint-x402/badges/score.svg";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payapi.network";

export const DESKMINT_SIGNING_SECRET =
  process.env.DESKMINT_SIGNING_SECRET || "deskmint-x402-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  auditUsd: 0.01,
  auditAtomic: "10000",
  migrateUsd: 0.01,
  migrateAtomic: "10000",
  tcoUsd: 0.01,
  tcoAtomic: "10000",
  fixturesUsd: 0.01,
  fixturesAtomic: "10000",
  kitUsd: 19,
};

export const EVM_PAYMENT_CHAINS = {
  base: {
    id: "base",
    chainId: 8453,
    name: "Base Mainnet",
    rpc: process.env.BASE_RPC_URL || "https://base-rpc.publicnode.com",
    tokens: { USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    id: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: process.env.ARBITRUM_RPC_URL || "https://arbitrum-one-rpc.publicnode.com",
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    },
    decimals: 6,
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    id: "polygon",
    chainId: 137,
    name: "Polygon PoS",
    rpc: process.env.POLYGON_RPC_URL || "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    },
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    id: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    rpc: process.env.ETH_RPC_URL || "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    },
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    id: "optimism",
    chainId: 10,
    name: "Optimism",
    rpc: process.env.OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    tokens: {
      USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    },
    decimals: 6,
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const SAMPLE_SCENARIOS = [
  { mode: "audit", scenario: "intercom_fin_bloat", label: "Intercom Fin ($0.99/res) + Missing HMAC user_hash (BLOCK)" },
  { mode: "migrate", scenario: "intercom_fin_bloat", label: "Generate CeDesk / Chatwoot Docker + HMAC Migration Plan" },
  { mode: "audit", scenario: "zendesk_seat_sprawl", label: "Zendesk Suite 14 Seats + Dormant Licenses + Unsigned Webhook (BLOCK)" },
  { mode: "audit", scenario: "freshdesk_webhook_ssrf", label: "Freshdesk Export Lock-In + Unverified Ticket Webhook (WARN)" },
  { mode: "audit", scenario: "cedesk_hardened_stack", label: "Self-Hosted CeDesk + HMAC Identity + Signed Webhooks (PASS)" },
  { mode: "tco", scenario: "helpdesk_tco_roi", label: "Zendesk/Intercom ($3,890/mo) vs Self-Hosted CeDesk ($24/mo) TCO" },
];

export const DESKMINT_GUIDES = [
  {
    slug: "zendesk-intercom-vs-cedesk-self-hosted-tco",
    title: "Zendesk & Intercom ($55-$139/seat) vs Self-Hosted CeDesk: 2027 Helpdesk TCO Audit",
    description:
      "Calculate hidden per-seat support taxes, dormant agent licenses, and $0.99 AI resolution overages before migrating to MIT self-hosted CeDesk or Chatwoot.",
    summary:
      "Growing SaaS teams routinely bleed $3,200 to $4,800 per month on per-seat helpdesk subscriptions plus $0.99/resolution AI add-ons. DeskMint audits support manifests in 5ms and emits a complete self-hosted CeDesk migration stack.",
    competitor: "Zendesk Suite ($55-$115/seat) & Intercom ($29-$139/seat + $0.99 Fin)",
    competitorRule:
      "Choose Zendesk Suite or Intercom if you need a fully managed multi-channel CRM with native phone trees, App Marketplace billing integrations, and zero DevOps ownership; choose DeskMint plus MIT self-hosted CeDesk whenever predictable flat infrastructure spend and full customer ticket sovereignty matter.",
    pitfalls: [
      "Paying full $89/seat enterprise support licenses for engineering reviewers and founders who only inspect two escalations a week.",
      "Signing annual seat commitments with a 20% buffer that silently auto-renew 60 days before renewal review.",
      "Exposing live support chat widgets without server-side HMAC user_hash verification, letting attackers spoof paying customer emails.",
    ],
    rows: [
      ["10-Agent Monthly Seat Cost", "$24/mo single VPS (CeDesk / Chatwoot)", "$890-$1,390/mo per-seat SaaS"],
      ["2,500 AI Resolutions / Mo", "$18-$45/mo direct LLM API tokens", "$2,475/mo at $0.99 per AI resolution"],
      ["Ticket & PII Ownership", "100% local Postgres SQL dump & JSONL", "Vendor cloud with export rate limits"],
      ["Widget Impersonation Guard", "Enforced HMAC-SHA256 user_hash middleware", "Optional manual dashboard toggle"],
    ],
    faqs: [
      {
        q: "Does DeskMint require connecting to my live Zendesk or Intercom account?",
        a: "No. DeskMint runs 100% offline on pasted JSON/YAML billing configs, widget snippets, or webhook handlers without storing API tokens.",
      },
      {
        q: "What is MIT-licensed CeDesk and how does DeskMint pair with it?",
        a: "CeDesk is an open-source self-hosted alternative to Zendesk and Intercom; DeskMint audits your existing SaaS costs and generates the Docker Compose, HMAC identity middleware, and JSONL importer to migrate cleanly.",
      },
      {
        q: "How much can a 10-person support team save by leaving per-resolution AI pricing?",
        a: "At 2,500 automated resolutions/month ($0.99 each) plus 10 seats at $89/mo, teams save roughly $39,800 annually after subtracting $24/mo VPS hosting and direct LLM tokens.",
      },
      {
        q: "When should we stick with Zendesk or Intercom instead of self-hosting?",
        a: "Stick with Zendesk or Intercom if your org requires turnkey omnichannel telephony, BPO seat management, and has zero infrastructure engineers.",
      },
      {
        q: "How much is the self-hosted DeskMint Migration Kit?",
        a: "A one-time $19 USDC/USDT or PayPal payment unlocks all 8 MIT source files permanently, or unlock All 121 Kits for $59.",
      },
    ],
  },
  {
    slug: "intercom-fin-ai-resolution-pricing-calculator",
    title: "Intercom Fin ($0.99/Resolution) Pricing Trap: Audit Deflection Fees & Direct LLM Math",
    description:
      "Model monthly Fin AI and Zendesk AI outcome-based billing spikes vs direct OpenAI/DeepSeek RAG triage on your own helpdesk.",
    summary:
      "Outcome-based AI support pricing looks cheap during low-volume onboarding, yet 4,000 monthly chat deflections at $0.99/resolution quietly add $47,520/year on top of seat fees. DeskMint decomposes every fee tier deterministically.",
    competitor: "Intercom Fin ($0.99/resolution) / Zendesk Advanced AI ($1.50/resolution)",
    competitorRule:
      "Choose Intercom Fin or Zendesk AI if you want zero-code help-center ingestion managed inside an existing enterprise billing contract; choose self-hosted RAG triage via DeskMint when resolution volume exceeds 500 tickets/month and unit margins matter.",
    pitfalls: [
      "Counting simple 'thank you' or auto-closed billing questions toward $0.99-$1.50 billable AI resolution quotas.",
      "Stacking $29/seat Copilot add-ons alongside per-resolution charges for human agents who still review drafts.",
      "Lacking hard monthly deflection caps in webhook queues, exposing budgets to bot spam spikes.",
    ],
    rows: [
      ["Cost per 1,000 AI Tickets", "$4-$12 in raw API tokens", "$990 (Intercom) to $1,500 (Zendesk)"],
      ["Spam / Bot Surge Exposure", "Rate-limited local Redis/Nginx queue", "Uncapped per-resolution invoice spike"],
      ["Agent Copilot Add-On", "$0 included in self-hosted stack", "$29-$50/seat/mo extra SKU"],
    ],
    faqs: [
      {
        q: "Why does $0.99 per AI resolution cost 80x more than raw LLM tokens?",
        a: "A typical 4,000-token RAG support reply costs ~$0.005-$0.012 on modern models, meaning $0.99 represents an 80x-150x SaaS markup.",
      },
      {
        q: "Can DeskMint estimate savings for Freshdesk Freddy AI too?",
        a: "Yes. Pass any seat count, seat price, and monthly AI deflection count into /api/desk/tco or the live calculator to model Freshdesk, Zendesk, or Intercom.",
      },
      {
        q: "How do I prevent chat widget bots from inflating AI ticket counts?",
        a: "Require authenticated HMAC user_hash tokens for logged-in sessions and enforce per-IP token buckets in Nginx before triggering LLM triage.",
      },
      {
        q: "Does DeskMint detect Copilot and WFM add-on bloat?",
        a: "Yes. Rule DSK-04 inspects config manifests for addOnSpendUsd, copilot_seats, and wfm_enabled flags.",
      },
      {
        q: "What formats can DeskMint audit in CI?",
        a: "JSON billing manifests, YAML/ENV config snippets, HTML widget embeds, and Express/Fastify webhook source files.",
      },
    ],
  },
  {
    slug: "intercom-hmac-user-hash-impersonation-fix",
    title: "Fix Unauthenticated Support Widget Impersonation: Enforce HMAC user_hash Before Launch",
    description:
      "Detect missing Intercom user_hash, Zendesk JWT identity verification, and unauthenticated chat widgets that expose private order histories.",
    summary:
      "Embedding window.intercomSettings with a bare email or user_id without a server-signed HMAC-SHA256 user_hash allows any attacker in DevTools to impersonate VIP customers and read support threads.",
    competitor: "Manual Security Pen-Test / Enterprise Security Add-On",
    competitorRule:
      "Choose an external penetration test consultancy if you need annual SOC2 attestation reports; choose DeskMint in CI/CD to catch missing user_hash and unsigned helpdesk webhooks on every commit in 5ms.",
    pitfalls: [
      "Passing email and user_id directly in client React props without computing crypto.createHmac('sha256', secret) on the server.",
      "Hardcoding the Intercom Identity Verification Secret or Zendesk signing key inside NEXT_PUBLIC_ client bundles.",
      "Ignoring unsigned support webhooks where forged payloads trigger automatic Stripe refunds or account resets.",
    ],
    rows: [
      ["Client Widget Check", "Flags missing user_hash / jwt_token", "Silent impersonation vulnerability"],
      ["Secret Exposure Guard", "Blocks NEXT_PUBLIC_* / VITE_* secret leaks", "Plaintext signing secret in browser JS"],
      ["Webhook Auth Rule", "Verifies X-Hub-Signature-256 / Zendesk sig", "Unauthenticated refund/escalation endpoint"],
    ],
    faqs: [
      {
        q: "How serious is a missing Intercom or Chatwoot HMAC user_hash?",
        a: "Critical. Without HMAC verification, anyone can pass another user's email in window.intercomSettings and view their entire private ticket history.",
      },
      {
        q: "Where must the HMAC user_hash be generated?",
        a: "Strictly on your backend API server using process.env.HELPDESK_HMAC_SECRET—never in client-side React or browser JS.",
      },
      {
        q: "Does DeskMint check webhook SSRF and signature verification too?",
        a: "Yes. Rule DSK-07 verifies signature headers and blocks internal metadata/RFC1918 callback URLs.",
      },
      {
        q: "Does the $19 DeskMint Migration Kit include drop-in HMAC middleware?",
        a: "Yes. File 03 is a zero-dependency Node.js HMAC-SHA256 user_hash + timingSafeEqual webhook verifier ready for Next.js, Express, or Hono.",
      },
      {
        q: "Can Claude Code or Cursor run this check automatically via MCP?",
        a: "Yes. Connect https://deskmint.psyverse.fun/mcp or run npx -y github:gewenbo01-debug/deskmint-x402 --stdio.",
      },
    ],
  },
  {
    slug: "freshdesk-to-self-hosted-helpdesk-migration",
    title: "Zendesk & Freshdesk JSONL Export Migration Checklist: Zero Lost Tickets or Attachment Links",
    description:
      "Audit ticket schema lock-in, attachment URL expiration, and SLA escalation routing before moving from Freshdesk or Zendesk to CeDesk.",
    summary:
      "Teams attempting weekend migrations from Freshdesk or Zendesk frequently discover expired pre-signed attachment URLs, missing custom field mappings, and broken inbound email forwarding. DeskMint validates migration readiness before cutover.",
    competitor: "Paid Helpdesk Migration Agencies ($1,500-$5,000 fixed fee)",
    competitorRule:
      "Choose a paid migration agency like Help Desk Migration if you have 500k+ legacy Salesforce Service Cloud custom objects requiring custom ETL consulting; choose DeskMint when migrating standard Zendesk/Intercom/Freshdesk JSONL exports to CeDesk or Chatwoot.",
    pitfalls: [
      "Copying Zendesk CDN attachment URLs verbatim into Postgres, only for attachments to 403 once the SaaS trial closes.",
      "Dropping requester timezone, organization_id, and SLA breach timestamps during naive CSV imports.",
      "Switching MX/support@ forwarding without preserving DKIM/SPF alignment and Reply-To thread headers.",
    ],
    rows: [
      ["Attachment Preservation", "Re-hosts assets to R2/S3 before SaaS cancel", "Broken 403 links after billing ends"],
      ["Schema Validation", "Maps status, priority, tags, custom_fields", "Flat CSV dumps losing thread context"],
      ["Cutover Cost", "$19 MIT Kit + 15-min Docker deploy", "$1,500-$5,000 third-party migration fee"],
    ],
    faqs: [
      {
        q: "How do I export tickets out of Zendesk or Intercom without losing threads?",
        a: "Use incremental JSONL exports (tickets, comments, users, organizations) and rewrite attachment URLs to local S3/R2 storage before terminating your subscription.",
      },
      {
        q: "Does DeskMint include a working JSONL-to-CeDesk converter?",
        a: "Yes. The $19 MIT kit ships zendesk-jsonl-to-cedesk.mjs that normalizes Zendesk/Intercom exports into clean CeDesk/Postgres records.",
      },
      {
        q: "How do I keep email threads intact after migrating?",
        a: "Preserve Message-ID and In-Reply-To headers in your SMTP/IMAP bridge and publish SPF + DKIM records before updating support@ forwarding.",
      },
      {
        q: "What happens to dormant agent seats during migration?",
        a: "Audit inactive agents via DSK-03 first and downgrade them to view-only or free internal collaborators in CeDesk.",
      },
      {
        q: "Can I verify the audit output before paying?",
        a: "Yes. Every tool and guide provides free interactive preview execution and /api/sample/audit fixtures.",
      },
    ],
  },
  {
    slug: "helpdesk-webhook-signature-ssrf-hardening",
    title: "Harden Support Webhooks Against SSRF & Forged Refund Triggers (DSK-07 Guide)",
    description:
      "Stop unverified Zendesk/Intercom webhook endpoints from leaking internal AWS metadata or issuing unauthorized account credits.",
    summary:
      "Helpdesk automation webhooks often bridge directly into Stripe refunds, user suspension, and internal Slack channels. Without timing-safe signature validation and outbound URL allowlists, a single forged POST turns support bots into an admin backdoor.",
    competitor: "Enterprise API Gateway WAF ($200+/mo)",
    competitorRule:
      "Choose an enterprise API gateway WAF if you need global DDoS mitigation across dozens of microservices; choose DeskMint to verify webhook HMAC signatures, replay timestamps, and SSRF guards inside your repo in milliseconds.",
    pitfalls: [
      "Comparing webhook HMAC hex digests with === instead of crypto.timingSafeEqual, leaking signature bytes.",
      "Allowing agents or custom webhook actions to fetch http://169.254.169.254 or 127.0.0.1 internal endpoints.",
      "Omitting replay-window timestamp checks (>300s), allowing attackers to replay captured escalation payloads.",
    ],
    rows: [
      ["Signature Comparison", "crypto.timingSafeEqual on raw body bytes", "String === or unverified JSON body"],
      ["Replay Protection", "Rejects timestamps older than 300s", "Accepts infinitely replayed webhooks"],
      ["Outbound SSRF Guard", "Blocks RFC1918, loopback & link-local IPs", "Blind fetch() on user-supplied webhook URL"],
    ],
    faqs: [
      {
        q: "Why must webhook HMAC verification read the raw request body?",
        a: "Re-serializing parsed JSON alters whitespace and key order, causing valid signatures to fail or forcing teams to disable verification.",
      },
      {
        q: "What replay window should support webhooks enforce?",
        a: "Enforce a strict 300-second (5-minute) tolerance on X-Slack-Request-Timestamp or X-Zendesk-Webhook-Signature-Timestamp headers.",
      },
      {
        q: "Does DeskMint detect hardcoded webhook secrets in config files?",
        a: "Yes. Rules DSK-05 and DSK-07 scan JS, TS, JSON, and YAML manifests for plaintext secrets and unsafe webhook URLs.",
      },
      {
        q: "Can DeskMint scan a full local repository offline?",
        a: "Yes. Run npx -y github:gewenbo01-debug/deskmint-x402 --scan-dir . with zero network calls.",
      },
      {
        q: "How are AI Agents billed if they call DeskMint over x402?",
        a: "Each API call settles $0.01 USDC on Base mainnet directly to 0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C with zero platform commission.",
      },
    ],
  },
];
