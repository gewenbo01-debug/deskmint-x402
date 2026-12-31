import {
  BASE_USDC_ADDRESS,
  CANONICAL_URL,
  DESKMINT_GUIDES,
  GITHUB_REPO_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  SERVICE_VERSION,
} from "./config.js";
import {
  SAMPLE_INTERCOM_CONFIG,
  calculateHelpdeskTco,
  generateDeskFixtures,
  getSampleAudit,
  getSampleMigrationPlan,
} from "./deskEngine.js";

function buildAccept(amountAtomic, description, resourceUrl) {
  return [
    {
      scheme: "exact",
      network: "eip155:8453",
      amount: String(amountAtomic),
      asset: BASE_USDC_ADDRESS,
      payTo: PAY_TO_ADDRESS,
      maxTimeoutSeconds: 120,
      extra: {
        name: "USD Coin",
        version: "2",
        resource: resourceUrl,
        description,
      },
    },
  ];
}

export function buildX402Catalog(baseUrl = CANONICAL_URL) {
  const endpoints = [
    {
      method: "POST",
      url: `${baseUrl}/api/desk/audit`,
      pricing: "$0.01 USDC (Base)",
      description:
        "10-rule Zendesk, Intercom & Freshdesk seat-bloat, $0.99 AI resolution fee, HMAC user_hash & webhook SSRF audit ($0.01 Base USDC)",
      accepts: buildAccept(
        PRICING.auditAtomic,
        "10-Rule Helpdesk Seat, AI Deflection & HMAC Guard Audit ($0.01 Base USDC)",
        `${baseUrl}/api/desk/audit`
      ),
    },
    {
      method: "POST",
      url: `${baseUrl}/api/desk/migrate-plan`,
      pricing: "$0.01 USDC (Base)",
      description:
        "Generate MIT self-hosted CeDesk / Chatwoot Docker Compose, HMAC-SHA256 user_hash middleware & cutover checklist ($0.01 Base USDC)",
      accepts: buildAccept(
        PRICING.migrateAtomic,
        "Zendesk/Intercom to Self-Hosted CeDesk Migration Plan ($0.01 Base USDC)",
        `${baseUrl}/api/desk/migrate-plan`
      ),
    },
    {
      method: "POST",
      url: `${baseUrl}/api/desk/tco`,
      pricing: "$0.01 USDC (Base)",
      description:
        "Calculate annual helpdesk savings comparing Intercom/Zendesk per-seat + AI fees vs $24/mo self-hosted CeDesk ($0.01 Base USDC)",
      accepts: buildAccept(
        PRICING.tcoAtomic,
        "Helpdesk Seat & AI Resolution TCO Calculator ($0.01 Base USDC)",
        `${baseUrl}/api/desk/tco`
      ),
    },
    {
      method: "GET",
      url: `${baseUrl}/api/desk/fixtures`,
      pricing: "$0.01 USDC (Base)",
      description:
        "Calibrated Intercom Fin, Zendesk Suite, Freshdesk & hardened CeDesk JSON fixtures ($0.01 Base USDC)",
      accepts: buildAccept(
        PRICING.fixturesAtomic,
        "Calibrated Helpdesk FinOps & Security Benchmark Fixtures ($0.01 Base USDC)",
        `${baseUrl}/api/desk/fixtures`
      ),
    },
  ];

  return {
    version: "x402/2",
    x402Version: 2,
    service: `${SERVICE_NAME} — Helpdesk FinOps & Self-Hosted CeDesk Migration Advisor`,
    payTo: PAY_TO_ADDRESS,
    network: "eip155:8453",
    sampleUrl: `${baseUrl}/api/sample/audit`,
    resources: endpoints.map((e) => e.url),
    accepts: endpoints[0].accepts,
    endpoints,
    discovery: {
      mcp: `${baseUrl}/mcp`,
      mcpManifest: `${baseUrl}/.well-known/mcp.json`,
      openapi: `${baseUrl}/openapi.json`,
      llms: `${baseUrl}/llms.txt`,
    },
    hub: HUB_URL,
  };
}

export function buildMcpManifest(baseUrl = CANONICAL_URL) {
  return {
    name: SERVICE_ID,
    displayName: SERVICE_NAME,
    version: SERVICE_VERSION,
    description:
      "Zero-SaaS Helpdesk & AI Support Cost Auditor, Zendesk/Intercom-to-CeDesk Migration Planner & HMAC user_hash Guard via x402 ($0.01), MCP & CLI.",
    url: baseUrl,
    mcpEndpoint: `${baseUrl}/mcp`,
    transport: "streamable-http",
    protocolVersions: ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"],
    repository: GITHUB_REPO_URL,
    payment: {
      protocol: "x402",
      network: "eip155:8453",
      payTo: PAY_TO_ADDRESS,
      portal: PAYMENT_PORTAL,
    },
  };
}

export function buildOpenApiSpec(baseUrl = CANONICAL_URL) {
  const sampleAudit = getSampleAudit("intercom_fin_bloat");
  const samplePlan = getSampleMigrationPlan("intercom_fin_bloat");
  const sampleTco = calculateHelpdeskTco();
  const sampleFixtures = generateDeskFixtures();

  return {
    openapi: "3.1.0",
    info: {
      title: SERVICE_NAME,
      version: SERVICE_VERSION,
      description:
        "Deterministic Zendesk, Intercom Fin & Freshdesk cost auditor, HMAC user_hash impersonation scanner & self-hosted CeDesk migration planner.",
      contact: { name: "Psyverse", url: PAYMENT_PORTAL },
      "x-guidance": `1. Test FREE /api/health, /api/sample/audit, /api/sample/migrate-plan, /api/sample/tco, or /mcp first. 2. Paid x402 routes require EIP-3009 Base USDC to ${PAY_TO_ADDRESS} via PAYMENT-SIGNATURE ($0.01). 3. Self-host the $19 DeskMint Migration Kit via POST /api/verify-tx.`,
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: {
          operationId: "getHealth",
          summary: "Free health & capability check",
          security: [],
          responses: { "200": { description: "Healthy" } },
        },
      },
      "/api/sample/audit": {
        get: {
          operationId: "getSampleAudit",
          summary: "Free calibrated helpdesk cost & HMAC audit sample",
          security: [],
          responses: { "200": { description: "Sample audit JSON", content: { "application/json": { example: sampleAudit } } } },
        },
      },
      "/api/sample/migrate-plan": {
        get: {
          operationId: "getSampleMigrationPlan",
          summary: "Free calibrated CeDesk Docker + HMAC migration plan sample",
          security: [],
          responses: { "200": { description: "Sample plan JSON", content: { "application/json": { example: samplePlan } } } },
        },
      },
      "/api/sample/tco": {
        get: {
          operationId: "getSampleTco",
          summary: "Free Zendesk/Intercom vs CeDesk TCO math",
          security: [],
          responses: { "200": { description: "Sample TCO JSON", content: { "application/json": { example: sampleTco } } } },
        },
      },
      "/api/desk/audit": {
        post: {
          operationId: "auditHelpdeskStack",
          summary: "10-rule helpdesk seat, AI deflection & HMAC audit ($0.01 Base USDC)",
          "x-payment-info": {
            protocols: ["x402"],
            pricingMode: "fixed",
            price: { amount: PRICING.auditAtomic, currency: "USDC", network: "eip155:8453" },
          },
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    configText: { type: "string" },
                    snippetText: { type: "string" },
                    environment: { type: "string" },
                  },
                  example: { configText: SAMPLE_INTERCOM_CONFIG.slice(0, 120), environment: "production" },
                },
              },
            },
          },
          responses: {
            "200": { description: "Audit result", content: { "application/json": { example: sampleAudit } } },
            "402": { description: "x402 Payment Required" },
          },
        },
      },
      "/api/desk/migrate-plan": {
        post: {
          operationId: "generateMigrationPlan",
          summary: "Generate MIT CeDesk Docker Compose & HMAC middleware ($0.01 Base USDC)",
          "x-payment-info": {
            protocols: ["x402"],
            pricingMode: "fixed",
            price: { amount: PRICING.migrateAtomic, currency: "USDC", network: "eip155:8453" },
          },
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    configText: { type: "string" },
                    snippetText: { type: "string" },
                    targetPlatform: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Migration plan", content: { "application/json": { example: samplePlan } } },
            "402": { description: "x402 Payment Required" },
          },
        },
      },
      "/api/desk/tco": {
        post: {
          operationId: "calculateHelpdeskTco",
          summary: "Helpdesk seat & $0.99 AI resolution TCO calculator ($0.01 Base USDC)",
          "x-payment-info": {
            protocols: ["x402"],
            pricingMode: "fixed",
            price: { amount: PRICING.tcoAtomic, currency: "USDC", network: "eip155:8453" },
          },
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    vendor: { type: "string" },
                    seats: { type: "number" },
                    seatPriceUsd: { type: "number" },
                    dormantSeats: { type: "number" },
                    aiResolutionsPerMonth: { type: "number" },
                    aiResolutionFeeUsd: { type: "number" },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "TCO result", content: { "application/json": { example: sampleTco } } },
            "402": { description: "x402 Payment Required" },
          },
        },
      },
      "/api/desk/fixtures": {
        get: {
          operationId: "getDeskFixtures",
          summary: "Calibrated helpdesk FinOps & security fixtures ($0.01 Base USDC)",
          "x-payment-info": {
            protocols: ["x402"],
            pricingMode: "fixed",
            price: { amount: PRICING.fixturesAtomic, currency: "USDC", network: "eip155:8453" },
          },
          responses: {
            "200": { description: "Fixture suite", content: { "application/json": { example: sampleFixtures } } },
            "402": { description: "x402 Payment Required" },
          },
        },
      },
      "/mcp": {
        post: {
          operationId: "invokeMcp",
          summary: "Streamable HTTP MCP JSON-RPC 2.0 endpoint",
          security: [],
          responses: { "200": { description: "JSON-RPC response" } },
        },
      },
    },
  };
}

export function buildLlmsTxt(baseUrl = CANONICAL_URL) {
  const guideLines = DESKMINT_GUIDES.map((g) => `- ${g.title}: ${baseUrl}/guides/${g.slug}`).join("\n");
  return `# ${SERVICE_NAME}
> Deterministic Helpdesk Seat & $0.99 AI Deflection Cost Auditor, HMAC user_hash Guard & Self-Hosted CeDesk Migration Planner.

## Key Links
- Home & Live Preview: ${baseUrl}/
- OpenAPI 3.1: ${baseUrl}/openapi.json
- x402 Discovery: ${baseUrl}/.well-known/x402.json
- Streamable HTTP MCP: ${baseUrl}/mcp
- Free Sample Audit: ${baseUrl}/api/sample/audit
- Free Sample TCO: ${baseUrl}/api/sample/tco
- Self-Hosted $19 Kit / All-121-Kit ($59): ${HUB_URL}
- Settlement Portal: ${PAYMENT_PORTAL}

## Guides
${guideLines}
`;
}
