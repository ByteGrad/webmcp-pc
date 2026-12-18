import { writeFileSync } from "node:fs";
import { names, products } from "./catalog.mjs";
for (const path of ["volt", "form", "arc", "refresh"]) {
  const redesign = path === "refresh",
    shop = redesign ? "arc" : path,
    brand = names[shop];
  const row = (p) => {
    const { sku, name, category, spec, price, i } = p;
    const sale = shop === "arc" && sku === "DU2";
    const img =
      '<div class="art pic' +
      i +
      '" role="img" aria-label="' +
      name +
      '"></div>';
    const buy =
      '<button class="buy" data-buy="' +
      sku +
      '" aria-label="Add ' +
      name +
      ' to cart">+</button>';
    const tag = sale
      ? "<em>−30%</em>"
      : shop === "form" && sku === "ICE"
        ? "<em>Studio pick</em>"
        : shop === "volt" && sku === "DU2"
          ? "<em>Best seller</em>"
          : "";
    const amount = (sale ? "<s>$799</s> " : "") + "<b>$" + price + "</b>";
    return redesign
      ? `<li id="${sku}" data-category="${category}">${img}<div><small>${category} / ${sku}</small><h2>${name}</h2><p>${spec}</p></div>${tag}<div class="amount">${amount}</div>${buy}</li>`
      : `<article id="${sku}" data-category="${category}"><div class="label"><small>${category} / <span class="sku">${sku}</span></small>${tag}</div>${img}<div class="info"><h2>${name}</h2><p>${spec}</p></div><div class="purchase"><div class="amount">${amount}</div>${buy}</div></article>`;
  };
  const title = {
    volt: "PC components",
    form: "The collection",
    arc: "Components",
  }[shop];
  const mast = {
    volt: '<path d="M17 0H7L1 15h8L5 27 25 9H14Z"/>',
    form: '<circle cx="9" cy="14" r="8"/><circle cx="20" cy="14" r="8" opacity=".6"/>',
    arc: '<path fill-rule="evenodd" d="M0 26a14 23 0 0 1 28 0h-6a8 17 0 0 0-16 0zM9 26a5 12 0 0 1 10 0z"/>',
  }[shop];
  writeFileSync(
    path + "/index.html",
    `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${brand} — Components</title><link rel="stylesheet" href="../store.css">
<body class="${shop} ${redesign ? "compact" : ""}" data-shop="${shop}">
<header><div class="width"><a class="brand" href="./"><svg width="32" height="32" viewBox="0 0 28 28" fill="currentColor">${mast}</svg>${brand}</a><nav><button data-filter="All">All parts</button><button data-filter="Graphics">Graphics</button><button data-filter="Processor">Processors</button><button data-filter="Case">Cases</button></nav>
<button id="bag"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4"/></svg> Cart <span>0</span></button></div></header>
<main class="width">
<div class="intro"><div><small>${{ volt: "Hardware &nbsp; / &nbsp; 01", form: "Edition 01 &nbsp; / &nbsp; Hardware", arc: "Arc Supply &nbsp; / &nbsp; In stock" }[shop]}</small><h1>${title}</h1></div>
<div class="controls"><button id="tools">Tools <span>↗</span></button><select aria-label="Sort products"><option>Featured</option><option>Lowest price</option><option>Highest price</option></select></div></div>
<${redesign ? "ul" : "section"} id="catalog">${products(shop).map(row).join("\n")}</${redesign ? "ul" : "section"}>
<footer>USD &nbsp; / &nbsp; Free shipping &nbsp; · &nbsp; Training storefront by ByteGrad. No orders or payments. &nbsp; <a href="../">Compare builds ↗</a></footer>
</main><dialog><div class="head"><strong></strong><button id="close" aria-label="Close">×</button></div><div id="inside"></div></dialog>
<script type="module" src="../store.mjs"></script></body></html>`,
  );
}
