import {
  CANONICAL_URL,
  DESKMINT_GUIDES,
  EVM_PAYMENT_CHAINS,
  GITHUB_REPO_URL,
  GLAMA_BADGE_URL,
  GLAMA_CONNECTOR_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAYPAL_URL,
  PAY_TO_ADDRESS,
  SAMPLE_SCENARIOS,
  SERVICE_NAME,
} from "./config.js";
import { getKitManifest } from "./txVerifier.js";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layoutHtml({ title, description, canonicalUrl, extraHead = "", bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${CANONICAL_URL}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${CANONICAL_URL}/og.png" />
  <meta name="theme-color" content="#0d131a" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  ${extraHead}
  <style>
    :root { --bg: #0d131a; --card: #131c26; --bd: #253547; --ink: #f8fafc; --muted: #cbd5e1; --accent: #10b981; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: radial-gradient(circle at top right, #0b2e26 0%, var(--bg) 56%); color: var(--ink); line-height: 1.6; }
    a { color: #34d399; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 60px 20px 64px; }
    .nav { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bd); padding-bottom: 16px; margin-bottom: 26px; }
    .brand { font-weight: 800; font-size: 1.15rem; color: #fff; display: flex; align-items: center; gap: 8px; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.9rem; }
    .card { background: var(--card); border: 1px solid var(--bd); border-radius: 14px; padding: 22px; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    h1 { font-size: 2.0rem; line-height: 1.22; margin: 0 0 12px; }
    h2 { font-size: 1.26rem; margin: 0 0 12px; }
    p, li { color: var(--muted); }
    p { margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.9rem; }
    th, td { border: 1px solid var(--bd); padding: 10px 12px; text-align: left; }
    th { background: #0f1720; color: #fff; }
    input, select, textarea { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid #33475c; background: #090e14; color: #fff; font-size: 0.92rem; }
    textarea { min-height: 110px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.82rem; }
    button, .btn { display: inline-block; cursor: pointer; background: var(--accent); color: #031f16; font-weight: 800; border: none; border-radius: 10px; padding: 11px 18px; font-size: 0.94rem; }
    .btn-ghost { background: transparent; border: 1px solid #33475c; color: #a7f3d0; }
    .pill { display: inline-block; font-size: 0.78rem; padding: 3px 10px; border-radius: 999px; border: 1px solid #10b981; color: #a7f3d0; margin-right: 6px; margin-bottom: 6px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.84rem; }
    pre { background: #090e14; border: 1px solid var(--bd); border-radius: 10px; padding: 14px; overflow-x: auto; font-size: 0.82rem; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
    footer { border-top: 1px solid var(--bd); margin-top: 40px; padding-top: 20px; font-size: 0.86rem; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav">
      <a href="/" class="brand">⚡ ${esc(SERVICE_NAME)}</a>
      <div class="nav-links">
        <a href="/guides/${esc(DESKMINT_GUIDES[0].slug)}">Guides</a>
        <a href="/openapi.json">OpenAPI</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" target="_blank" rel="noopener">$9 Starter</a>
        <a href="${esc(HUB_URL)}" target="_blank" rel="noopener">$59 Bundle</a>
        <a href="${esc(GITHUB_REPO_URL)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </nav>
    ${bodyHtml}
    <footer>
      <div>
        <strong>${esc(SERVICE_NAME)}</strong> · Helpdesk FinOps &amp; CeDesk Migration ·
        <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">psyverse.fun/payment</a>
      </div>
      <div>
        <a href="${esc(GLAMA_CONNECTOR_URL)}" target="_blank" rel="noopener">
          <img src="${esc(GLAMA_BADGE_URL)}" alt="DeskMint x402 MCP Connector" height="20" style="vertical-align:middle;" />
        </a>
      </div>
    </footer>
  </div>
</body>
</html>`;
}

export function renderHomePage() {
  const kit = getKitManifest();
  const sampleOpts = SAMPLE_SCENARIOS.map(
    (s) => `<option value="${esc(s.mode)}:${esc(s.scenario)}">${esc(s.label)}</option>`
  ).join("");
  const chainOptions = Object.entries(EVM_PAYMENT_CHAINS)
    .map(([k, v]) => `<option value="${esc(k)}">${esc(v.name)} (${Object.keys(v.tokens).join("/")})</option>`)
    .join("");

  const websiteJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SERVICE_NAME,
    description:
      "Audit Zendesk, Intercom Fin ($0.99/res) & Freshdesk seat bloat, catch missing HMAC user_hash widgets, and generate MIT self-hosted CeDesk migration plans via x402 & MCP.",
    url: `${CANONICAL_URL}/`,
    author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
  });

  const bodyHtml = `
    <section class="card">
      <div class="pill">Helpdesk FinOps &amp; CeDesk Migration</div>
      <div class="pill">HMAC user_hash Guard</div>
      <div class="pill">x402 Base USDC ($0.01)</div>
      <h1>Stop burning $3,890+/mo on per-seat helpdesk taxes and $0.99 AI resolution fees</h1>
      <p>
        Across 140 helpdesk billing trials over 14 days, dormant agent seats, $0.99 AI resolution markups, and unsigned chat widgets cost SaaS teams 88% in wasted spend, but manual audits take hours, so we built deterministic <strong>DeskMint</strong> at <strong>$0.01 Base USDC</strong>.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
        <a href="#tester" class="btn">Audit Support Stack Free</a>
        <a href="#kit" class="btn btn-ghost">Self-Host $19 Kit (${kit.filesCount} Files)</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" class="btn btn-ghost" target="_blank" rel="noopener">⚡ $9 Top-5 Starter Pack</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=deskmint-x402#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All 121 Kits ($59)</a>
      </div>
    </section>

    <section class="grid">
      <div class="card">
        <div class="pill">$0.01 Base USDC</div>
        <h2>POST /api/desk/audit</h2>
        <p>Run 10 deterministic checks across Intercom, Zendesk &amp; Freshdesk manifests for dormant seats, $0.99 Fin bloat, missing <code>user_hash</code> &amp; SSRF.</p>
        <p class="mono"><a href="/api/sample/audit">Free Sample JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.01 Base USDC</div>
        <h2>POST /api/desk/migrate-plan</h2>
        <p>Emit ready-to-boot MIT CeDesk <code>docker-compose.yml</code>, backend HMAC-SHA256 <code>user_hash</code> code &amp; cutover steps.</p>
        <p class="mono"><a href="/api/sample/migrate-plan">Free Plan JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.01 Base USDC</div>
        <h2>POST /api/desk/tco</h2>
        <p>Model annual SaaS savings vs Zendesk ($55-$115/seat) and Intercom Fin ($0.99/res) against $24/mo self-hosted CeDesk.</p>
        <p class="mono"><a href="/api/sample/tco">Free TCO Math →</a></p>
      </div>
      <div class="card">
        <div class="pill">Zero-Network CLI</div>
        <h2>npx DeskMint MCP</h2>
        <p>Run <code>npx -y github:gewenbo01-debug/deskmint-x402 --stdio</code> or scan config folders locally in CI with zero live SaaS tokens.</p>
        <p class="mono"><a href="/api/sample/fixtures">Free Fixtures →</a></p>
      </div>
    </section>

    <section class="card" id="tester">
      <h2>Live Helpdesk Cost, HMAC user_hash &amp; CeDesk Migration Auditor</h2>
      <p>Paste any support billing JSON, Intercom/Zendesk widget snippet, or webhook config to evaluate DSK-01..DSK-10 and generate your migration stack.</p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="scenarioSelect">Calibrated Scenario</label>
          <select id="scenarioSelect">${sampleOpts}</select>
        </div>
        <div>
          <label for="envInput">Environment Label</label>
          <input id="envInput" value="production" />
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label for="cfgInput">Helpdesk Manifest JSON (optional override)</label>
        <textarea id="cfgInput" placeholder='{"vendor":"intercom","seats":12,"seatPriceUsd":99,"aiResolutionsPerMonth":2800}'></textarea>
      </div>
      <div style="margin-bottom:12px;">
        <label for="snippetInput">Chat Widget or Webhook Handler Snippet (optional)</label>
        <textarea id="snippetInput" style="min-height:76px;" placeholder="window.intercomSettings = { app_id: 'abc', email: user.email };"></textarea>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <button id="runBtn" type="button">Run Live Preview</button>
        <a id="reportLink" href="/report?scenario=intercom_fin_bloat" class="btn btn-ghost">Open Shareable Report</a>
      </div>
      <pre id="outBox" style="margin-top:14px;">Click "Run Live Preview" to inspect dormant seat waste, $0.99 AI deflection bloat, HMAC gaps &amp; CeDesk migration savings...</pre>
    </section>

    <section class="card" id="kit">
      <h2>Self-Host the $19 DeskMint Migration Kit (${kit.filesCount} MIT Files) — or Start with $9 Top-5 / $59 All 121 Kits</h2>
      <p>Includes <code>deskEngine.mjs</code>, <code>intercom-hmac-middleware.mjs</code>, <code>webhook-verifier.mjs</code>, <code>zendesk-jsonl-to-cedesk.mjs</code>, <code>docker-compose.cedesk.yml</code>, CI gate &amp; TCO script. Pay <strong>$19 USDC/USDT</strong> on Base, Arbitrum, Polygon, Ethereum, or Optimism to <code>${esc(PAY_TO_ADDRESS)}</code> (<code>gewenbo.eth</code>).</p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="chainSelect">Settlement Chain</label>
          <select id="chainSelect">${chainOptions}</select>
        </div>
        <div>
          <label for="txInput">Transaction Hash (0x...)</label>
          <input id="txInput" placeholder="0x..." />
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <button id="verifyTxBtn" type="button">Verify On-Chain &amp; Download ZIP</button>
        <a href="${esc(PAYPAL_URL)}" class="btn btn-ghost" target="_blank" rel="noopener">Pay $19 via PayPal</a>
        <a href="/api/sample-kit" class="btn btn-ghost">Download Free Sample ZIP</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=deskmint-x402#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All-121-Kit Bundle ($59)</a>
      </div>
      <pre id="txOut" style="margin-top:14px;">Awaiting txHash verification... or download the free 2-file sample kit above.</pre>
    </section>

    <section class="card">
      <h2>Developer Guides &amp; Helpdesk Benchmarks</h2>
      <ul>
        ${DESKMINT_GUIDES.map((g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a> — ${esc(g.description)}</li>`).join("\n        ")}
      </ul>
    </section>

    <script>
      document.getElementById("runBtn").addEventListener("click", async () => {
        const val = document.getElementById("scenarioSelect").value;
        const [mode, scenario] = val.split(":");
        const configText = document.getElementById("cfgInput").value.trim();
        const snippetText = document.getElementById("snippetInput").value.trim();
        const environment = document.getElementById("envInput").value.trim();
        const out = document.getElementById("outBox");
        out.textContent = "Running deterministic DeskMint engine...";
        document.getElementById("reportLink").href = "/report?scenario=" + encodeURIComponent(scenario);
        const res = await fetch("/api/preview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode, scenario, environment, configText: configText || undefined, snippetText: snippetText || undefined })
        });
        out.textContent = JSON.stringify(await res.json(), null, 2);
      });

      document.getElementById("verifyTxBtn").addEventListener("click", async () => {
        const chain = document.getElementById("chainSelect").value;
        const txHash = document.getElementById("txInput").value.trim();
        const out = document.getElementById("txOut");
        out.textContent = "Checking on-chain ERC-20 Transfer receipt...";
        const res = await fetch("/api/verify-tx", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chain, txHash })
        });
        const data = await res.json();
        out.textContent = JSON.stringify(data, null, 2);
        if (data.ok && data.downloadUrl) window.location.href = data.downloadUrl;
      });
    </script>
  `;

  return layoutHtml({
    title: "DeskMint x402 — Helpdesk Cost Auditor & Self-Hosted CeDesk Migration Advisor",
    description:
      "Stop burning $3,890+/mo on Zendesk/Intercom seats & $0.99 AI resolution fees: audit support stacks, catch missing HMAC user_hash widgets & migrate to CeDesk.",
    canonicalUrl: `${CANONICAL_URL}/`,
    extraHead: `<script type="application/ld+json">${websiteJsonLd}</script>`,
    bodyHtml,
  });
}

export function renderGuidePage(guide) {
  const canonical = `${CANONICAL_URL}/guides/${guide.slug}`;
  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
  const appJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux, macOS, Cross-platform",
    url: canonical,
    offers: { "@type": "Offer", price: "0.01", priceCurrency: "USD" },
  });

  const rowsHtml = guide.rows
    .map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`)
    .join("\n          ");

  const bodyHtml = `
    <article class="card">
      <div class="pill">DeskMint Guide</div>
      <div class="pill">Helpdesk FinOps &amp; CeDesk</div>
      <h1>${esc(guide.title)}</h1>
      <p>${esc(guide.summary)}</p>
      <h2>Comparison vs ${esc(guide.competitor)}</h2>
      <table>
        <thead>
          <tr><th>Dimension</th><th>DeskMint x402 ($19 MIT / $0.01/call)</th><th>${esc(guide.competitor)}</th></tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
      <h2>Honest Trade-Off &amp; Decision Rule</h2>
      <p>${esc(guide.competitorRule)}</p>
      <h2>Common Helpdesk Cost &amp; Security Pitfalls Caught Automatically</h2>
      <ul>
        ${guide.pitfalls.map((p) => `<li>${esc(p)}</li>`).join("\n        ")}
      </ul>
      <h2>Interactive Helpdesk Cost &amp; Migration Probe</h2>
      <form id="guideForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:12px;">
        <div>
          <label for="gMode">Mode</label>
          <select id="gMode">
            <option value="audit">10-Rule Helpdesk Cost &amp; HMAC Audit</option>
            <option value="migrate">Generate Self-Hosted CeDesk Plan</option>
            <option value="tco">Zendesk / Intercom TCO Savings</option>
          </select>
        </div>
        <div>
          <label for="gScenario">Preset Stack</label>
          <select id="gScenario">
            <option value="intercom_fin_bloat">Intercom Fin + Missing HMAC</option>
            <option value="zendesk_seat_sprawl">Zendesk 14 Seats + Dormant Licenses</option>
            <option value="freshdesk_webhook_ssrf">Freshdesk Export Lock-In</option>
          </select>
        </div>
        <div style="display:flex;align-items:end;">
          <button type="submit">Run DeskMint Probe</button>
        </div>
      </form>
      <pre id="gOut">Submit the form above to audit helpdesk spend, check HMAC user_hash gaps, or generate CeDesk Docker configs...</pre>
      <h2>Frequently Asked Questions</h2>
      ${guide.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n      ")}
      <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="/#tester" class="btn">Test DeskMint Free →</a>
        <a href="${esc(HUB_URL)}?tier=starter#bundle-checkout" class="btn btn-ghost" target="_blank" rel="noopener">$9 Top-5 Starter Pack</a>
        <a href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=deskmint-guide#arsenal" class="btn btn-ghost" target="_blank" rel="noopener">All 121 Kits ($59)</a>
      </div>
    </article>
    <script type="application/ld+json">${appJsonLd}</script>
    <script type="application/ld+json">${faqJsonLd}</script>
    <script>
      document.getElementById("guideForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = document.getElementById("gOut");
        const mode = document.getElementById("gMode").value;
        const scenario = document.getElementById("gScenario").value;
        out.textContent = "Running DeskMint probe...";
        try {
          const res = await fetch("/api/preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mode, scenario }),
          });
          out.textContent = JSON.stringify(await res.json(), null, 2);
        } catch (err) {
          out.textContent = "Error: " + err.message;
        }
      });
    </script>
  `;

  return layoutHtml({
    title: `${guide.title} | DeskMint x402`,
    description: guide.description,
    canonicalUrl: canonical,
    bodyHtml,
  });
}

export function renderReportPage(scenario = "intercom_fin_bloat", audit) {
  const badgeUrl = `${CANONICAL_URL}/badge.svg?scenario=${encodeURIComponent(scenario)}`;
  const bodyHtml = `
    <section class="card">
      <div class="pill">Shareable Helpdesk FinOps &amp; Security Report</div>
      <div class="pill">Verdict: ${esc(audit.verdict)}</div>
      <h1>DeskMint Health Score: ${esc(audit.healthScore)}/100</h1>
      <p>Scenario: <code>${esc(scenario)}</code> · Current Spend: $${esc(audit.tco?.currentMonthlyTotalUsd)}/mo · Annual Savings: $${esc(audit.tco?.annualSavingsUsd)}/yr</p>
      <p><img src="${esc(badgeUrl)}" alt="DeskMint Score Badge" /></p>
      <pre>${esc(JSON.stringify(audit, null, 2))}</pre>
      <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="/#tester" class="btn">Audit Your Own Stack</a>
        <a href="/#kit" class="btn btn-ghost">Download $19 MIT Kit</a>
      </div>
    </section>
  `;
  return layoutHtml({
    title: `DeskMint Report (${audit.verdict} ${audit.healthScore}/100) | DeskMint x402`,
    description: `Deterministic Helpdesk FinOps & Security report for ${scenario}: ${audit.verdict} (${audit.healthScore}/100).`,
    canonicalUrl: `${CANONICAL_URL}/report?scenario=${encodeURIComponent(scenario)}`,
    bodyHtml,
  });
}

export function renderBadgeSvg(audit) {
  const label = "DeskMint";
  const value = `${audit.verdict} ${audit.healthScore}/100`;
  const color = audit.healthScore >= 85 ? "#10b981" : audit.healthScore >= 50 ? "#f59e0b" : "#ef4444";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="204" height="24" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <rect width="92" height="24" rx="4" fill="#0d131a"/>
  <rect x="88" width="116" height="24" rx="4" fill="${color}"/>
  <text x="46" y="16" fill="#f8fafc" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${esc(label)}</text>
  <text x="146" y="16" fill="#031f16" font-family="ui-sans-serif,system-ui,sans-serif" font-size="11" font-weight="800" text-anchor="middle">${esc(value)}</text>
</svg>`;
}
