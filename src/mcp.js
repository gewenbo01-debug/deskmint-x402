import { CANONICAL_URL, PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import {
  auditHelpdeskStack,
  calculateHelpdeskTco,
  generateMigrationPlan,
  getSampleAudit,
  getSampleMigrationPlan,
  validateDeskInput,
} from "./deskEngine.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const TOOL_LIST = [
  {
    name: "audit_helpdesk_stack",
    description:
      "Deterministic 10-rule Zendesk, Intercom Fin & Freshdesk auditor checking per-seat bloat, $0.99-$1.50 AI resolution overages, dormant licenses, missing HMAC user_hash verification, and webhook SSRF.",
    annotations: {
      title: "10-Rule Helpdesk Cost & Security Audit",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        configText: { type: "string", maxLength: 524288, description: "Helpdesk billing JSON/YAML or config manifest" },
        snippetText: { type: "string", maxLength: 131072, description: "Optional chat widget or webhook source snippet" },
        environment: { type: "string", description: "Target environment label (production, staging, ci)" },
        sample: { type: "boolean", description: "Return calibrated Intercom Fin cost & HMAC audit sample" },
      },
    },
  },
  {
    name: "generate_migration_plan",
    description:
      "Generate immediately usable MIT self-hosted CeDesk Docker Compose YAML, backend HMAC-SHA256 user_hash middleware, and 5-step Zendesk/Intercom cutover checklist.",
    annotations: {
      title: "Self-Hosted CeDesk Migration Plan Generator",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        configText: { type: "string", maxLength: 524288, description: "Helpdesk billing JSON or config manifest" },
        snippetText: { type: "string", maxLength: 131072, description: "Optional widget or webhook snippet" },
        targetPlatform: { type: "string", description: "Self-hosted target (cedesk or chatwoot)" },
        sample: { type: "boolean", description: "Return calibrated CeDesk migration plan sample" },
      },
    },
  },
  {
    name: "calculate_helpdesk_tco",
    description:
      "Calculate annual savings comparing Zendesk ($55-$115/seat) or Intercom ($29-$139/seat + $0.99 Fin resolution) vs $24/mo self-hosted CeDesk.",
    annotations: {
      title: "Helpdesk Seat & AI Resolution TCO Calculator",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        vendor: { type: "string", description: "Current vendor (intercom, zendesk, freshdesk)" },
        seats: { type: "number", minimum: 0, description: "Total paid support seats" },
        seatPriceUsd: { type: "number", minimum: 0, description: "Monthly price per seat in USD" },
        dormantSeats: { type: "number", minimum: 0, description: "Inactive or reviewer-only seats" },
        aiResolutionsPerMonth: { type: "number", minimum: 0, description: "Monthly AI deflection resolutions" },
        aiResolutionFeeUsd: { type: "number", minimum: 0, description: "Fee per AI resolution in USD (e.g. 0.99)" },
      },
    },
  },
  {
    name: "get_deskmint_health",
    description: "Check DeskMint x402 service health, Base USDC treasury address & helpdesk migration readiness.",
    annotations: {
      title: "DeskMint Service Health",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
];

export const MCP_TOOLS = TOOL_LIST;

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

async function runWithOptionalX402({ headers, baseUrl, pathname, amountAtomic, description, runner }) {
  const paymentPayload = extractPaymentHeader(headers);
  if (paymentPayload) {
    const resourceUrl = `${baseUrl}${pathname}`;
    const settled = await verifyAndSettleX402({ paymentPayload, amountAtomic, resourceUrl, description });
    if (!settled.ok) {
      return {
        isError: true,
        content: [{ type: "text", text: JSON.stringify(buildPaymentRequiredBody({ amountAtomic, resourceUrl, description })) }],
      };
    }
  }
  const output = await runner();
  return {
    content: [{ type: "text", text: JSON.stringify(output, null, 2) }],
  };
}

const SUPPORTED_PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INSTRUCTIONS =
  "Use get_deskmint_health, audit_helpdesk_stack, generate_migration_plan, and calculate_helpdesk_tco to diagnose Zendesk/Intercom seat and $0.99 AI deflection bloat, flag missing HMAC user_hash widgets, and generate self-hosted CeDesk Docker configs.";

export async function handleMcpRequest(rpc, { baseUrl = CANONICAL_URL, headers = {} } = {}) {
  if (!rpc || typeof rpc !== "object") {
    return jsonRpcError(null, -32600, "Invalid JSON-RPC request");
  }

  const { id, method, params } = rpc;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }

  if (method === "initialize") {
    const requested = typeof params?.protocolVersion === "string" ? params.protocolVersion.trim() : "";
    const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0];
    return jsonRpcResult(id, {
      protocolVersion: negotiated,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
      instructions: SERVER_INSTRUCTIONS,
    });
  }

  if (method === "ping") {
    return jsonRpcResult(id, {});
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOL_LIST });
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};

    if (name === "get_deskmint_health") {
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                ok: true,
                service: SERVICE_NAME,
                serviceId: SERVICE_ID,
                version: SERVICE_VERSION,
                canonicalUrl: CANONICAL_URL,
                tools: TOOL_LIST.length,
                x402PricingUsd: PRICING,
              },
              null,
              2
            ),
          },
        ],
      });
    }

    if (name === "audit_helpdesk_stack") {
      if (args.configText || args.snippetText) {
        const check = validateDeskInput(args);
        if (!check.ok) return jsonRpcError(id, -32602, check.error);
      }
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/desk/audit",
        amountAtomic: PRICING.auditAtomic,
        description: "10-Rule Helpdesk Seat, AI Deflection & HMAC Guard Audit ($0.01 Base USDC)",
        runner: async () =>
          args.sample || (!args.configText && !args.snippetText)
            ? getSampleAudit("intercom_fin_bloat")
            : auditHelpdeskStack(args),
      });
      return jsonRpcResult(id, res);
    }

    if (name === "generate_migration_plan") {
      if (args.configText || args.snippetText) {
        const check = validateDeskInput(args);
        if (!check.ok) return jsonRpcError(id, -32602, check.error);
      }
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/desk/migrate-plan",
        amountAtomic: PRICING.migrateAtomic,
        description: "Zendesk/Intercom to Self-Hosted CeDesk Migration Plan ($0.01 Base USDC)",
        runner: async () =>
          args.sample || (!args.configText && !args.snippetText)
            ? getSampleMigrationPlan("intercom_fin_bloat")
            : generateMigrationPlan(args),
      });
      return jsonRpcResult(id, res);
    }

    if (name === "calculate_helpdesk_tco") {
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/desk/tco",
        amountAtomic: PRICING.tcoAtomic,
        description: "Helpdesk Seat & AI Resolution TCO Calculator ($0.01 Base USDC)",
        runner: async () => calculateHelpdeskTco(args),
      });
      return jsonRpcResult(id, res);
    }

    return jsonRpcError(id, -32601, `Unknown tool: ${name}`);
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}
