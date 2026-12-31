#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { handleMcpRequest } from "../src/mcp.js";
import {
  auditHelpdeskStack,
  calculateHelpdeskTco,
  generateDeskFixtures,
  generateMigrationPlan,
  getSampleAudit,
  getSampleMigrationPlan,
} from "../src/deskEngine.js";

const args = process.argv.slice(2);

function getArg(flag, fallback = null) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith("--")) return args[idx + 1];
  return fallback;
}

if (args.includes("--stdio")) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const rpc = JSON.parse(trimmed);
      const reply = await handleMcpRequest(rpc);
      if (reply !== null) process.stdout.write(`${JSON.stringify(reply)}\n`);
    } catch (err) {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } })}\n`
      );
    }
  });
} else if (args.includes("--scan-dir")) {
  const rootDir = path.resolve(getArg("--scan-dir", "."));
  const files = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (["node_modules", ".git", ".next", "dist"].includes(ent.name)) continue;
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (/\.(json|js|ts|jsx|tsx|yml|yaml|html)$/i.test(ent.name) && /helpdesk|intercom|zendesk|freshdesk|support|chat|webhook/i.test(ent.name)) {
        files.push(p);
      }
    }
  }
  if (fs.existsSync(rootDir)) walk(rootDir);
  const combined = files.slice(0, 25).map((f) => fs.readFileSync(f, "utf8")).join("\n");
  const out = combined.trim()
    ? auditHelpdeskStack({ snippetText: combined, environment: "ci-scan-dir" })
    : { ok: true, verdict: "PASS", healthScore: 100, findingsCount: 0, findings: [] };
  console.log(JSON.stringify({ scannedFiles: files.length, ...out }, null, 2));
  if (out.verdict === "BLOCK") process.exitCode = 1;
} else if (args.includes("--audit")) {
  const target = getArg("--audit");
  if (args.includes("--sample") || !target) {
    const out = getSampleAudit("intercom_fin_bloat");
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  } else {
    const text = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target;
    const out = auditHelpdeskStack({ configText: text });
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  }
} else if (args.includes("--migrate")) {
  if (args.includes("--sample")) {
    console.log(JSON.stringify(getSampleMigrationPlan("intercom_fin_bloat"), null, 2));
  } else {
    const target = getArg("--migrate");
    const text = target && fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target || "";
    console.log(JSON.stringify(generateMigrationPlan({ configText: text }), null, 2));
  }
} else if (args.includes("--tco")) {
  console.log(
    JSON.stringify(
      calculateHelpdeskTco({
        vendor: getArg("--vendor", "intercom"),
        seats: Number(getArg("--seats", "10")),
        seatPriceUsd: Number(getArg("--seat-price", "89")),
        aiResolutionsPerMonth: Number(getArg("--ai-res", "2500")),
      }),
      null,
      2
    )
  );
} else if (args.includes("--fixtures")) {
  console.log(JSON.stringify(generateDeskFixtures(), null, 2));
} else {
  console.log(`DeskMint x402 CLI (https://deskmint.psyverse.fun)
Usage:
  deskmint-x402 --stdio
  deskmint-x402 --audit --sample
  deskmint-x402 --scan-dir .
  deskmint-x402 --migrate --sample
  deskmint-x402 --tco --seats 10 --seat-price 89 --ai-res 2500
`);
}
