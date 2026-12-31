export const SAMPLE_INTERCOM_CONFIG = JSON.stringify(
  {
    vendor: "intercom",
    seats: 12,
    dormantSeats: 4,
    seatPriceUsd: 99,
    aiResolutionsPerMonth: 2800,
    aiResolutionFeeUsd: 0.99,
    addOnSpendUsd: 420,
    annualBufferPct: 28,
    widgetSnippet: `<script>window.intercomSettings = { app_id: "x9k2m1p", email: user.email, user_id: user.id };</script>`,
    webhookUrl: "http://169.254.169.254/latest/meta-data/iam",
    webhookVerifySignature: false,
    exportBackupEnabled: false,
    escalationFallbackEnabled: false,
  },
  null,
  2
);

export const SAMPLE_ZENDESK_CONFIG = JSON.stringify(
  {
    vendor: "zendesk",
    seats: 14,
    dormantSeats: 5,
    seatPriceUsd: 89,
    aiResolutionsPerMonth: 1200,
    aiResolutionFeeUsd: 1.5,
    addOnSpendUsd: 350,
    annualBufferPct: 25,
    widgetSnippet: `const zendeskToken = "zd_live_secret_9918273645abcdef"; window.zE('messenger', 'loginUser', email);`,
    webhookUrl: "https://hooks.example.com/zendesk/refund",
    webhookVerifySignature: false,
    exportBackupEnabled: false,
    escalationFallbackEnabled: false,
  },
  null,
  2
);

export const SAMPLE_FRESHDESK_CONFIG = JSON.stringify(
  {
    vendor: "freshdesk",
    seats: 6,
    dormantSeats: 1,
    seatPriceUsd: 49,
    aiResolutionsPerMonth: 450,
    aiResolutionFeeUsd: 0.8,
    addOnSpendUsd: 90,
    annualBufferPct: 12,
    widgetSnippet: `<script>window.FreshworksWidget('identify', 'ticketForm', { email: currentUser.email });</script>`,
    webhookUrl: "https://api.myapp.com/webhooks/freshdesk",
    webhookVerifySignature: true,
    exportBackupEnabled: false,
    escalationFallbackEnabled: true,
  },
  null,
  2
);

export const SAMPLE_HARDENED_CEDESK = JSON.stringify(
  {
    vendor: "cedesk",
    seats: 10,
    dormantSeats: 0,
    seatPriceUsd: 0,
    selfHostedInfraUsd: 24,
    aiResolutionsPerMonth: 2800,
    aiResolutionFeeUsd: 0,
    addOnSpendUsd: 0,
    annualBufferPct: 0,
    widgetSnippet: `const userHash = crypto.createHmac("sha256", process.env.HELPDESK_HMAC_SECRET).update(userId).digest("hex");`,
    webhookUrl: "https://support.myapp.com/api/webhooks/cedesk",
    webhookVerifySignature: true,
    exportBackupEnabled: true,
    escalationFallbackEnabled: true,
  },
  null,
  2
);

const SEVERITY_PENALTY = { critical: 24, high: 16, medium: 9, low: 4 };

export function validateDeskInput({ configText = "", snippetText = "" } = {}) {
  const combined = `${configText || ""}\n${snippetText || ""}`;
  if (combined.length > 524288) {
    return { ok: false, error: "Input exceeds 512 KB deterministic scan limit." };
  }
  return { ok: true };
}

function safeParseObject(configText) {
  if (!configText || typeof configText !== "string") return {};
  const trimmed = configText.trim();
  if (!trimmed.startsWith("{")) return {};
  try {
    const parsed = JSON.parse(trimmed);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function extractNumber(obj, text, keys, regexFallback, fallback = 0) {
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && !Number.isNaN(Number(obj[k]))) {
      return Number(obj[k]);
    }
  }
  if (regexFallback && text) {
    const m = text.match(regexFallback);
    if (m && m[1] !== undefined && !Number.isNaN(Number(m[1]))) return Number(m[1]);
  }
  return fallback;
}

export function calculateHelpdeskTco({
  vendor = "intercom",
  seats = 10,
  seatPriceUsd = 89,
  dormantSeats = 3,
  aiResolutionsPerMonth = 2500,
  aiResolutionFeeUsd = 0.99,
  addOnSpendUsd = 290,
  selfHostedInfraUsd = 24,
  llmTokensPerMonthUsd = 22,
} = {}) {
  const nSeats = Math.max(0, Number(seats) || 0);
  const pSeat = Math.max(0, Number(seatPriceUsd) || 0);
  const nDormant = Math.min(nSeats, Math.max(0, Number(dormantSeats) || 0));
  const aiRes = Math.max(0, Number(aiResolutionsPerMonth) || 0);
  const aiFee = Math.max(0, Number(aiResolutionFeeUsd) || 0);
  const addOns = Math.max(0, Number(addOnSpendUsd) || 0);
  const infra = Math.max(0, Number(selfHostedInfraUsd) || 0);
  const tokens = Math.max(0, Number(llmTokensPerMonthUsd) || 0);

  const monthlySeatsUsd = Math.round(nSeats * pSeat * 100) / 100;
  const monthlyDormantWasteUsd = Math.round(nDormant * pSeat * 100) / 100;
  const monthlyAiResolutionUsd = Math.round(aiRes * aiFee * 100) / 100;
  const currentMonthlyTotalUsd = Math.round((monthlySeatsUsd + monthlyAiResolutionUsd + addOns) * 100) / 100;
  const selfHostedMonthlyUsd = Math.round((infra + tokens) * 100) / 100;
  const monthlySavingsUsd = Math.max(0, Math.round((currentMonthlyTotalUsd - selfHostedMonthlyUsd) * 100) / 100);
  const annualSavingsUsd = Math.round(monthlySavingsUsd * 12 * 100) / 100;
  const paybackDays = monthlySavingsUsd > 0 ? Math.max(1, Math.ceil((19 / monthlySavingsUsd) * 30)) : 0;

  return {
    ok: true,
    vendor: String(vendor || "intercom").toLowerCase(),
    inputs: {
      seats: nSeats,
      dormantSeats: nDormant,
      seatPriceUsd: pSeat,
      aiResolutionsPerMonth: aiRes,
      aiResolutionFeeUsd: aiFee,
      addOnSpendUsd: addOns,
      selfHostedInfraUsd: infra,
      llmTokensPerMonthUsd: tokens,
    },
    monthlySeatsUsd,
    monthlyDormantWasteUsd,
    monthlyAiResolutionUsd,
    currentMonthlyTotalUsd,
    selfHostedMonthlyUsd,
    monthlySavingsUsd,
    annualSavingsUsd,
    kitPaybackDays: paybackDays,
    kitPriceUsd: 19,
  };
}

export function auditHelpdeskStack({ configText = "", snippetText = "", environment = "production" } = {}) {
  const raw = `${configText || ""}\n${snippetText || ""}`;
  const cfg = safeParseObject(configText);

  const vendor = String(
    cfg.vendor ||
      (/zendesk/i.test(raw) ? "zendesk" : /freshdesk|freshworks/i.test(raw) ? "freshdesk" : /cedesk|chatwoot/i.test(raw) ? "cedesk" : "intercom")
  ).toLowerCase();

  const isSelfHosted = vendor === "cedesk" || vendor === "chatwoot";
  const seats = extractNumber(cfg, raw, ["seats", "agentSeats"], /seats?\s*[:=]\s*(\d+)/i, isSelfHosted ? 10 : 8);
  const dormantSeats = extractNumber(cfg, raw, ["dormantSeats", "inactiveSeats"], /dormant[_a-z]*\s*[:=]\s*(\d+)/i, 0);
  const seatPriceUsd = extractNumber(
    cfg,
    raw,
    ["seatPriceUsd", "seatPrice"],
    /seatPrice(?:Usd)?\s*[:=]\s*(\d+(?:\.\d+)?)/i,
    isSelfHosted ? 0 : vendor === "freshdesk" ? 49 : 89
  );
  const aiResolutions = extractNumber(
    cfg,
    raw,
    ["aiResolutionsPerMonth", "aiResolutions"],
    /aiResolutions(?:PerMonth)?\s*[:=]\s*(\d+)/i,
    0
  );
  const aiFee = extractNumber(
    cfg,
    raw,
    ["aiResolutionFeeUsd", "aiFee"],
    /aiResolutionFee(?:Usd)?\s*[:=]\s*(\d+(?:\.\d+)?)/i,
    isSelfHosted ? 0 : vendor === "zendesk" ? 1.5 : 0.99
  );
  const addOnSpend = extractNumber(cfg, raw, ["addOnSpendUsd", "copilotSpendUsd"], /addOnSpend(?:Usd)?\s*[:=]\s*(\d+)/i, 0);
  const annualBufferPct = extractNumber(cfg, raw, ["annualBufferPct"], /annualBufferPct\s*[:=]\s*(\d+)/i, 0);
  const selfHostedInfraUsd = extractNumber(cfg, raw, ["selfHostedInfraUsd"], null, 24);

  const tco = calculateHelpdeskTco({
    vendor,
    seats,
    seatPriceUsd,
    dormantSeats,
    aiResolutionsPerMonth: aiResolutions,
    aiResolutionFeeUsd: aiFee,
    addOnSpendUsd: addOnSpend,
    selfHostedInfraUsd,
  });

  const findings = [];
  const pushFinding = (ruleId, severity, title, evidence, remediation) => {
    findings.push({ ruleId, severity, title, evidence, remediation });
  };

  if (!isSelfHosted && tco.monthlySeatsUsd > 300) {
    pushFinding(
      "DSK-01",
      "high",
      "Per-seat helpdesk SaaS tax exceeds $300/month",
      `${seats} seats x $${seatPriceUsd}/mo = $${tco.monthlySeatsUsd}/mo`,
      "Migrate agent inbox to MIT self-hosted CeDesk ($24/mo flat VPS) to eliminate per-seat billing."
    );
  }

  if (!isSelfHosted && tco.monthlyAiResolutionUsd >= 200) {
    pushFinding(
      "DSK-02",
      "critical",
      "Per-resolution AI deflection fee spike",
      `${aiResolutions} resolutions/mo x $${aiFee} = $${tco.monthlyAiResolutionUsd}/mo`,
      "Replace outcome-billed AI add-ons with direct OpenAI/DeepSeek RAG triage (~$22/mo) + Redis rate limits."
    );
  }

  if (!isSelfHosted && dormantSeats > 0) {
    pushFinding(
      "DSK-03",
      "medium",
      "Dormant or occasional reviewer seats paying full agent rate",
      `${dormantSeats} inactive seats costing $${tco.monthlyDormantWasteUsd}/mo`,
      "Reclaim unused licenses immediately and move engineering/exec reviewers to read-only webhooks or CeDesk."
    );
  }

  if (!isSelfHosted && addOnSpend > 0) {
    pushFinding(
      "DSK-04",
      "medium",
      "Copilot / WFM / Sandbox add-on sprawl",
      `$${addOnSpend}/mo in helpdesk add-on SKUs`,
      "Consolidate macros, SLAs, and internal notes inside a single self-hosted CeDesk Postgres database."
    );
  }

  const secretPattern = /(?:zd_live_secret|intercom_secret|freshdesk_api_key|NEXT_PUBLIC_[A-Z0-9_]*(?:SECRET|HMAC|KEY)|sk_live_[A-Za-z0-9]{12,})/;
  if (secretPattern.test(raw)) {
    pushFinding(
      "DSK-05",
      "critical",
      "Hardcoded helpdesk API or HMAC signing secret exposed in config/snippet",
      "Detected live token or NEXT_PUBLIC_* secret literal in widget/config text",
      "Move signing keys to server-only environment variables (HELPDESK_HMAC_SECRET) and rotate leaked tokens."
    );
  }

  const hasWidgetIdentify = /intercomSettings|zE\s*\(\s*['"]messenger['"]|FreshworksWidget\s*\(\s*['"]identify['"]/i.test(raw);
  const hasHmacVerify = /user_hash|createHmac|jwt_token|identity_verification/i.test(raw);
  if (hasWidgetIdentify && !hasHmacVerify) {
    pushFinding(
      "DSK-06",
      "critical",
      "Support chat widget lacks HMAC user_hash / JWT identity verification",
      "Widget identifies user by email/user_id with no HMAC-SHA256 user_hash signature",
      "Compute user_hash = HMAC_SHA256(secret, userId) on your backend and verify it before loading prior threads."
    );
  }

  const webhookUrl = String(cfg.webhookUrl || "");
  const ssrfMatch = /(?:169\.254\.169\.254|127\.0\.0\.1|localhost|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+)/i.test(raw);
  const sigDisabled = cfg.webhookVerifySignature === false || /verifySignature\s*[:=]\s*false/i.test(raw);
  if (ssrfMatch || sigDisabled) {
    pushFinding(
      "DSK-07",
      ssrfMatch ? "critical" : "high",
      ssrfMatch ? "Helpdesk webhook targets internal metadata / RFC1918 SSRF address" : "Webhook HMAC signature verification is disabled",
      ssrfMatch ? `Unsafe callback target: ${webhookUrl || "internal IP in config"}` : "webhookVerifySignature=false allows forged refund/escalation POSTs",
      "Enforce crypto.timingSafeEqual raw-body HMAC verification, 300s timestamp window, and public-IP allowlists."
    );
  }

  if (cfg.exportBackupEnabled === false || /exportBackupEnabled\s*[:=]\s*false/i.test(raw)) {
    pushFinding(
      "DSK-08",
      "medium",
      "Missing automated JSONL ticket & attachment backup before lock-in",
      "exportBackupEnabled=false risks losing pre-signed attachment URLs on cancellation",
      "Schedule nightly incremental JSONL + attachment S3/R2 mirroring using zendesk-jsonl-to-cedesk.mjs."
    );
  }

  if (cfg.escalationFallbackEnabled === false || /escalationFallbackEnabled\s*[:=]\s*false/i.test(raw)) {
    pushFinding(
      "DSK-09",
      "low",
      "Single-point SLA escalation routing without IMAP/SMTP fallback",
      "escalationFallbackEnabled=false",
      "Configure secondary IMAP/webhook dead-letter queue so urgent billing tickets never drop silently."
    );
  }

  if (!isSelfHosted && annualBufferPct > 20) {
    pushFinding(
      "DSK-10",
      "medium",
      "Annual seat buffer over-commitment (>20% idle headroom)",
      `${annualBufferPct}% unused annual seat buffer locked in contract`,
      "Disable auto-renewal 60 days ahead and switch seasonal staff to flat-rate self-hosted CeDesk seats."
    );
  }

  const totalPenalty = findings.reduce((acc, f) => acc + (SEVERITY_PENALTY[f.severity] || 5), 0);
  const healthScore = Math.max(0, Math.min(100, 100 - totalPenalty));
  const hasCritical = findings.some((f) => f.severity === "critical");
  const verdict = hasCritical || healthScore < 55 ? "BLOCK" : findings.length > 0 ? "WARN" : "PASS";

  return {
    ok: true,
    environment,
    vendor,
    verdict,
    healthScore,
    findingsCount: findings.length,
    findings,
    tco,
    recommendedActions: findings.map((f) => `[${f.ruleId}] ${f.remediation}`),
  };
}

export function generateMigrationPlan({ configText = "", snippetText = "", targetPlatform = "cedesk" } = {}) {
  const audit = auditHelpdeskStack({ configText, snippetText, environment: "migration-plan" });
  const target = String(targetPlatform || "cedesk").toLowerCase();

  const dockerCompose = `services:
  cedesk-db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: cedesk
      POSTGRES_USER: cedesk
      POSTGRES_PASSWORD: \${CEDESK_DB_PASSWORD}
    volumes:
      - cedesk_pgdata:/var/lib/postgresql/data
  cedesk-app:
    image: ghcr.io/cevanos/cedesk:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:3080:3000"
    environment:
      DATABASE_URL: postgres://cedesk:\${CEDESK_DB_PASSWORD}@cedesk-db:5432/cedesk
      HELPDESK_HMAC_SECRET: \${HELPDESK_HMAC_SECRET}
    depends_on:
      - cedesk-db
volumes:
  cedesk_pgdata:`;

  const hmacSnippet = `import crypto from "node:crypto";

export function signSupportUserHash(userId, secret = process.env.HELPDESK_HMAC_SECRET) {
  if (!secret || secret.length < 24) throw new Error("HELPDESK_HMAC_SECRET must be >= 24 chars");
  return crypto.createHmac("sha256", secret).update(String(userId)).digest("hex");
}`;

  const steps = [
    "1. Export incremental tickets, comments, users, and attachments to local JSONL + S3/R2 before canceling SaaS seats.",
    "2. Deploy MIT self-hosted CeDesk via docker-compose.cedesk.yml behind Caddy/Nginx TLS.",
    "3. Inject backend HMAC-SHA256 user_hash verification into your support widget to close DSK-06 impersonation.",
    "4. Verify inbound/outbound webhooks with crypto.timingSafeEqual and public-IP SSRF guards (DSK-07).",
    "5. Cut over support@ MX/forwarding and reclaim dormant SaaS agent seats to capture full monthly savings.",
  ];

  return {
    ok: true,
    sourceVendor: audit.vendor,
    targetPlatform: target,
    verdict: audit.verdict,
    healthScore: audit.healthScore,
    findingsResolved: audit.findingsCount,
    estimatedMonthlySavingsUsd: audit.tco.monthlySavingsUsd,
    estimatedAnnualSavingsUsd: audit.tco.annualSavingsUsd,
    steps,
    artifacts: {
      dockerComposeYml: dockerCompose,
      hmacMiddlewareJs: hmacSnippet,
    },
  };
}

export function getSampleAudit(scenario = "intercom_fin_bloat") {
  if (scenario === "zendesk_seat_sprawl") {
    return { scenario, ...auditHelpdeskStack({ configText: SAMPLE_ZENDESK_CONFIG, environment: "production" }) };
  }
  if (scenario === "freshdesk_webhook_ssrf") {
    return { scenario, ...auditHelpdeskStack({ configText: SAMPLE_FRESHDESK_CONFIG, environment: "staging" }) };
  }
  if (scenario === "cedesk_hardened_stack") {
    return { scenario, ...auditHelpdeskStack({ configText: SAMPLE_HARDENED_CEDESK, environment: "production" }) };
  }
  return { scenario: "intercom_fin_bloat", ...auditHelpdeskStack({ configText: SAMPLE_INTERCOM_CONFIG, environment: "production" }) };
}

export function getSampleMigrationPlan(scenario = "intercom_fin_bloat") {
  const map = {
    zendesk_seat_sprawl: SAMPLE_ZENDESK_CONFIG,
    freshdesk_webhook_ssrf: SAMPLE_FRESHDESK_CONFIG,
    cedesk_hardened_stack: SAMPLE_HARDENED_CEDESK,
    intercom_fin_bloat: SAMPLE_INTERCOM_CONFIG,
  };
  return { scenario, ...generateMigrationPlan({ configText: map[scenario] || SAMPLE_INTERCOM_CONFIG }) };
}

export function generateDeskFixtures() {
  return {
    ok: true,
    fixtureCount: 4,
    fixtures: [
      { id: "intercom_fin_bloat", configText: SAMPLE_INTERCOM_CONFIG },
      { id: "zendesk_seat_sprawl", configText: SAMPLE_ZENDESK_CONFIG },
      { id: "freshdesk_webhook_ssrf", configText: SAMPLE_FRESHDESK_CONFIG },
      { id: "cedesk_hardened_stack", configText: SAMPLE_HARDENED_CEDESK },
    ],
  };
}
