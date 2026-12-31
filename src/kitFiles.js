export const KIT_FILES = [
  {
    name: "README.md",
    content: `# DeskMint Migration & Helpdesk FinOps Kit (MIT)

Self-hosted Zendesk / Intercom / Freshdesk cost auditor, HMAC identity guard, webhook verifier, and CeDesk JSONL importer.

## Quick Start
1. Audit any helpdesk manifest:
   node ci-desk-gate.mjs --sample
2. Calculate annual seat + AI deflection savings:
   node tco-audit.mjs --seats 12 --seat-price 99 --ai-res 2800
3. Convert Zendesk/Intercom JSONL exports for CeDesk:
   node zendesk-jsonl-to-cedesk.mjs export.jsonl > cedesk-import.json
4. Boot MIT CeDesk locally:
   docker compose -f docker-compose.cedesk.yml up -d
`,
  },
  {
    name: "deskEngine.mjs",
    content: `import crypto from "node:crypto";

export function auditConfig(cfg = {}) {
  const findings = [];
  const seats = Number(cfg.seats || 0);
  const price = Number(cfg.seatPriceUsd || 0);
  const aiRes = Number(cfg.aiResolutionsPerMonth || 0);
  const aiFee = Number(cfg.aiResolutionFeeUsd || 0.99);
  if (seats * price > 300) findings.push({ ruleId: "DSK-01", severity: "high", monthly: seats * price });
  if (aiRes * aiFee >= 200) findings.push({ ruleId: "DSK-02", severity: "critical", monthly: aiRes * aiFee });
  if (Number(cfg.dormantSeats || 0) > 0) findings.push({ ruleId: "DSK-03", severity: "medium", dormant: cfg.dormantSeats });
  if (cfg.webhookVerifySignature === false) findings.push({ ruleId: "DSK-07", severity: "high" });
  return { ok: true, verdict: findings.some((f) => f.severity === "critical") ? "BLOCK" : findings.length ? "WARN" : "PASS", findings };
}

export function signUserHash(userId, secret) {
  return crypto.createHmac("sha256", secret).update(String(userId)).digest("hex");
}
`,
  },
  {
    name: "intercom-hmac-middleware.mjs",
    content: `import crypto from "node:crypto";

export function attachSupportIdentity(req, res, next) {
  const secret = process.env.HELPDESK_HMAC_SECRET || "";
  if (!secret) return res.status(500).json({ error: "Missing HELPDESK_HMAC_SECRET" });
  const userId = req.user?.id || "";
  if (!userId) return res.status(401).json({ error: "Unauthenticated support session" });
  req.supportIdentity = {
    userId,
    userHash: crypto.createHmac("sha256", secret).update(String(userId)).digest("hex"),
  };
  return next();
}
`,
  },
  {
    name: "webhook-verifier.mjs",
    content: `import crypto from "node:crypto";

export function verifyWebhookSignature({ rawBody, signatureHex, timestampSec, secret, maxSkewSec = 300 }) {
  const now = Math.floor(Date.now() / 1000);
  if (!timestampSec || Math.abs(now - Number(timestampSec)) > maxSkewSec) {
    return { ok: false, reason: "Replay timestamp outside 300s window" };
  }
  const expected = crypto.createHmac("sha256", secret).update(\`\${timestampSec}.\${rawBody}\`).digest("hex");
  const a = Buffer.from(String(signatureHex || ""), "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "Invalid HMAC signature" };
  }
  return { ok: true };
}
`,
  },
  {
    name: "zendesk-jsonl-to-cedesk.mjs",
    content: `import fs from "node:fs";

export function convertJsonlLines(jsonlText) {
  return String(jsonlText || "")
    .split(/\\r?\\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const src = JSON.parse(line);
      return {
        externalId: String(src.id || ""),
        subject: String(src.subject || "Imported Ticket"),
        status: src.status === "solved" || src.status === "closed" ? "resolved" : "open",
        priority: src.priority || "normal",
        requesterEmail: src.requester?.email || src.email || "",
        tags: Array.isArray(src.tags) ? src.tags : [],
        createdAt: src.created_at || new Date().toISOString(),
      };
    });
}

if (process.argv[2] && fs.existsSync(process.argv[2])) {
  const records = convertJsonlLines(fs.readFileSync(process.argv[2], "utf8"));
  console.log(JSON.stringify({ count: records.length, records }, null, 2));
}
`,
  },
  {
    name: "docker-compose.cedesk.yml",
    content: `services:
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
  cedesk_pgdata:
`,
  },
  {
    name: "ci-desk-gate.mjs",
    content: `import { auditConfig } from "./deskEngine.mjs";

const sample = {
  seats: 12,
  dormantSeats: 4,
  seatPriceUsd: 99,
  aiResolutionsPerMonth: 2800,
  aiResolutionFeeUsd: 0.99,
  webhookVerifySignature: false,
};
const result = auditConfig(sample);
console.log(JSON.stringify(result, null, 2));
if (result.verdict === "BLOCK") process.exitCode = 1;
`,
  },
  {
    name: "tco-audit.mjs",
    content: `const args = process.argv.slice(2);
const get = (k, d) => {
  const i = args.indexOf(k);
  return i !== -1 && args[i + 1] ? Number(args[i + 1]) : d;
};
const seats = get("--seats", 10);
const price = get("--seat-price", 89);
const aiRes = get("--ai-res", 2500);
const aiFee = get("--ai-fee", 0.99);
const currentMonthly = seats * price + aiRes * aiFee;
const selfHostedMonthly = 46;
console.log(JSON.stringify({
  currentMonthlyUsd: currentMonthly,
  selfHostedMonthlyUsd: selfHostedMonthly,
  annualSavingsUsd: Math.max(0, (currentMonthly - selfHostedMonthly) * 12),
}, null, 2));
`,
  },
];
