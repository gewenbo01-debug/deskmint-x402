import assert from "node:assert/strict";
import http from "node:http";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SAMPLE_FRESHDESK_CONFIG,
  SAMPLE_HARDENED_CEDESK,
  SAMPLE_INTERCOM_CONFIG,
  SAMPLE_ZENDESK_CONFIG,
  auditHelpdeskStack,
  calculateHelpdeskTco,
  generateMigrationPlan,
} from "../src/deskEngine.js";
import { PAY_TO_ADDRESS, PRICING } from "../src/config.js";
import { routeRequest } from "../src/router.js";
import { buildZipBuffer, evaluateTransferReceipt, signKitToken, verifyKitToken } from "../src/txVerifier.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

// 1. Deterministic 10-rule helpdesk audit & migration planner
{
  const intercom = auditHelpdeskStack({ configText: SAMPLE_INTERCOM_CONFIG });
  assert.equal(intercom.verdict, "BLOCK");
  assert.ok(intercom.findings.some((f) => f.ruleId === "DSK-01"));
  assert.ok(intercom.findings.some((f) => f.ruleId === "DSK-02"));
  assert.ok(intercom.findings.some((f) => f.ruleId === "DSK-06"));
  assert.ok(intercom.findings.some((f) => f.ruleId === "DSK-07"));

  const zendesk = auditHelpdeskStack({ configText: SAMPLE_ZENDESK_CONFIG });
  assert.equal(zendesk.verdict, "BLOCK");
  assert.ok(zendesk.findings.some((f) => f.ruleId === "DSK-05"));

  const freshdesk = auditHelpdeskStack({ configText: SAMPLE_FRESHDESK_CONFIG });
  assert.equal(freshdesk.verdict, "BLOCK");
  assert.ok(freshdesk.findings.some((f) => f.ruleId === "DSK-08"));

  const cedesk = auditHelpdeskStack({ configText: SAMPLE_HARDENED_CEDESK });
  assert.equal(cedesk.verdict, "PASS");
  assert.equal(cedesk.healthScore, 100);

  const plan = generateMigrationPlan({ configText: SAMPLE_INTERCOM_CONFIG });
  assert.ok(plan.artifacts.dockerComposeYml.includes("cevanos/cedesk"));
  assert.ok(plan.artifacts.hmacMiddlewareJs.includes("createHmac"));
}

// 2. TCO & ZIP / Token / On-chain receipt verification
{
  const tco = calculateHelpdeskTco({ seats: 10, seatPriceUsd: 89, aiResolutionsPerMonth: 2500, aiResolutionFeeUsd: 0.99, addOnSpendUsd: 290 });
  assert.equal(tco.monthlySeatsUsd, 890);
  assert.equal(tco.monthlyAiResolutionUsd, 2475);
  assert.ok(tco.annualSavingsUsd > 40000);

  const zip = buildZipBuffer();
  assert.equal(zip.slice(0, 2).toString(), "PK");

  const tok = signKitToken({ txHash: "0x" + "a".repeat(64), chain: "base", symbol: "USDC", amountUsd: 19 });
  assert.equal(verifyKitToken(tok).valid, true);

  const receipt = {
    status: "0x1",
    transactionHash: "0x" + "b".repeat(64),
    logs: [
      {
        address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
        topics: [
          "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
          "0x" + "0".repeat(24) + "1".repeat(40),
          "0x" + "0".repeat(24) + PAY_TO_ADDRESS.slice(2).toLowerCase(),
        ],
        data: "0x" + (19_000_000n).toString(16),
      },
    ],
  };
  const ev = evaluateTransferReceipt({ receipt, chainKey: "base", minUsd: PRICING.kitUsd });
  assert.equal(ev.ok, true);
  assert.equal(ev.amountUsd, 19);
}

// 3. HTTP + x402 402-first (GET + POST) + MCP integration test
{
  const srv = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const port = srv.address().port;
  const base = `http://127.0.0.1:${port}`;

  try {
    for (const p of [
      "/",
      "/icon.svg",
      "/robots.txt",
      "/sitemap.xml",
      "/llms.txt",
      "/openapi.json",
      "/.well-known/x402.json",
      "/.well-known/mcp.json",
      "/api/health",
      "/api/sample/audit",
      "/api/sample/migrate-plan",
      "/api/sample/tco",
      "/api/sample/fixtures",
      "/api/sample-kit",
      "/badge.svg",
      "/report",
      "/guides/zendesk-intercom-vs-cedesk-self-hosted-tco",
    ]) {
      const r = await fetch(`${base}${p}`);
      assert.equal(r.status, 200, `GET ${p} failed`);
      const h = await fetch(`${base}${p}`, { method: "HEAD" });
      assert.equal(h.status, 200, `HEAD ${p} failed`);
    }

    for (const p of ["/api/desk/audit", "/api/desk/migrate-plan", "/api/desk/tco", "/api/desk/fixtures"]) {
      const rp = await fetch(`${base}${p}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      assert.equal(rp.status, 402, `POST ${p} should return 402`);
      assert.ok(rp.headers.get("payment-required"), `Missing PAYMENT-REQUIRED on POST ${p}`);
      const rg = await fetch(`${base}${p}`);
      assert.equal(rg.status, 402, `GET ${p} should return 402`);
      assert.ok(rg.headers.get("payment-required"), `Missing PAYMENT-REQUIRED on GET ${p}`);
    }

    const mcpRes = await fetch(`${base}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    assert.equal(mcpRes.status, 200);
    const mcpJson = await mcpRes.json();
    assert.equal(mcpJson.result.tools.length, 4);
    for (const t of mcpJson.result.tools) {
      assert.equal(t.annotations.readOnlyHint, true);
    }

    const callRes = await fetch(`${base}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "generate_migration_plan", arguments: { sample: true } } }),
    });
    const callJson = await callRes.json();
    assert.ok(callJson.result.content[0].text.includes("cevanos/cedesk"));
  } finally {
    srv.close();
  }
}

// 4. CLI & stdio MCP round-trip test
{
  const cliPath = path.join(PROJECT_ROOT, "bin", "cli.mjs");
  const res = spawnSync("node", [cliPath, "--stdio"], {
    input: JSON.stringify({ jsonrpc: "2.0", id: 9, method: "tools/list" }) + "\n",
    encoding: "utf8",
  });
  assert.equal(res.status, 0);
  const parsed = JSON.parse(res.stdout.trim());
  assert.equal(parsed.result.tools.length, 4);
}

console.log("DeskMint x402: ALL TESTS PASSED");
