import { toolRows, build, history as snapshots, validate } from "./compare.mjs";
import { parts, names } from "./catalog.mjs";
const $ = (q) => document.querySelector(q);
const offers = await fetch("./offers.json", { cache: "no-store" }).then((r) =>
  r.json(),
);
const shops = Object.keys(names);
for (const shop of shops)
  validate(
    offers.filter((r) => r.shop === shop),
    shop,
  );
const amount = (n) => "$" + n.toLocaleString("en-US");
const baseline = build(toolRows);
function view() {
  const mode = ["#tools", "#compare", "#history"].includes(location.hash)
    ? location.hash
    : "#tools";
  const tools = mode === "#tools";
  const rows = tools ? toolRows : offers;
  const { selected, total, length, limit } = build(rows);
  for (const a of document.querySelectorAll(".seg a"))
    a.classList.toggle("on", a.hash === mode);
  $("#budget").innerHTML =
    `<div><strong>${amount(total)}</strong><span> / $1,500</span></div><i style="--w:${total / 15}%"></i><div><span>Budget left</span><b class="win">${amount(1500 - total)}</b></div>`;
  const out = $("#results");
  if (mode === "#history") {
    const price = offers.find((r) => r.shop === "arc" && r.sku === "DU2").price;
    const series = [...snapshots, ["Dec 18", price]];
    const low = Math.min(...series.map((p) => p[1]));
    const x = (i) => 48 + 69 * i,
      y = (p) => 35 + (820 - p) * 0.71;
    out.innerHTML = `<div class="rhead"><strong>RTX 5070 Duo &nbsp; / &nbsp; Arc</strong><span>SKU &nbsp; DU2</span></div>
  <h2><s>$799</s>${amount(price)} <small>−${Math.round((1 - price / 799) * 100)}%</small></h2>
  <p>Current offer · Bright Data</p>
  <svg viewBox="0 0 720 315" role="img" aria-label="Illustrative history. Low of 529 dollars on November 15, current offer ${price} dollars.">
   ${[800, 700, 600, 500].map((p) => `<line x1="48" x2="680" y1="${y(p)}" y2="${y(p)}" stroke="#363b3e" stroke-dasharray="4 5"/><text x="0" y="${y(p) + 5}">$${p}</text>`).join("")}
   <path d="M${series.map(([, p], i) => x(i) + " " + y(p)).join(" L")}" stroke="#d1fa63" stroke-width="3" pathLength="1" fill="none"/>
   ${series
     .map(
       (
         [d, p],
         i,
       ) => `<circle cx="${x(i)}" cy="${y(p)}" r="5" fill="#d1fa63" stroke="#141616" stroke-width="2"><title>${d} · $${p}</title></circle>
   ${[0, 2, 4, 7, 9].includes(i) ? `<text x="${x(i)}" y="303" text-anchor="middle">${d}</text>` : ""}
   ${[5, 7, 9].includes(i) ? `<text class="label" x="${x(i)+(i===9?23:0)}" y="${y(p) - 15}" text-anchor="middle">$${p}</text>` : ""}`,
     )
     .join("")}
  </svg>
  <div class="legend"><span>Nov 15 low &nbsp;<b>$${low}</b></span><span>Today &nbsp;<b>$${price - low} above low</b></span></div>
  <div class="legend">Illustrative history &nbsp; · &nbsp; Last point from the Arc listing</div>`;
    return;
  }
  const cell = (p, s) => {
    const found = rows.find((r) => r.shop === s && r.sku === p.sku);
    return `<td class="${found ? (p.shop === s ? "win" : "") : "off"}">${found ? amount(found.price) : "—"}</td>`;
  };
  out.innerHTML = `<div class="rhead"><strong>${tools ? "Store tools" : "Public listings"}</strong><span>${rows.length} offers &nbsp; / &nbsp; ${tools ? "2" : "3"} stores</span></div>
 <table><thead><tr><th>Component</th>${shops.map((s) => `<th><a href="${s}/">${names[s]} ↗</a></th>`).join("")}</tr></thead>
 <tbody>${selected.map((p, n) => `<tr style="--n:${n}"><td><div class="art pic${parts.findIndex((v) => v[0] === p.sku)}"></div>${p.name}</td>${shops.map((s) => cell(p, s)).join("")}</tr>`).join("")}</tbody></table>
 <div class="summary"><span>${tools ? "Store tool logic · Missing offers shown as —" : "Scraper Studio · " + (offers.length - rows.filter((p) => toolRows.some((t) => t.shop === p.shop && t.sku === p.sku)).length) + " additional offers"}</span><b>${tools ? length + " mm GPU / " + limit + " mm case" : "Save " + amount(baseline.total - total) + " on the same parts"}</b></div>`;
}
window.onhashchange = view;
view();
