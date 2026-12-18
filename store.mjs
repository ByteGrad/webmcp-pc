import { searchCatalog } from "./scope.mjs";
import { products, names } from "./catalog.mjs";
const $ = (selector) => document.querySelector(selector);
const shop = document.body.dataset.shop;
const stock = products(shop);
const cart = new Set();
const dialog = $("dialog");
const inside = $("#inside");
const list = $("#catalog");
const heading = $("h1").textContent;
const tiles = [...list.children];
function render(filter = "All") {
  const sort = $("select").selectedIndex;
  const price = (item) => stock.find((p) => p.sku === item.id).price;
  const rows = [...tiles];
  if (sort) rows.sort((a, b) => (price(a) - price(b)) * (sort === 1 ? 1 : -1));
  for (const item of rows) {
    item.hidden = filter !== "All" && item.dataset.category !== filter;
    list.append(item);
  }
  $("h1").textContent =
    filter === "All"
      ? heading
      : { Graphics: "Graphics cards", Processor: "Processors", Case: "Cases" }[
          filter
        ];
  document
    .querySelectorAll("nav button")
    .forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
}
document
  .querySelectorAll("nav button")
  .forEach((b) => (b.onclick = () => render(b.dataset.filter)));
$("select").onchange = () => render($("nav button.active")?.dataset.filter);
$("#close").onclick = () => dialog.close();
function panel(title, content) {
  $(".head strong").textContent = title;
  inside.innerHTML = content;
  if (!dialog.open) dialog.showModal();
}
function showCart() {
  const chosen = stock.filter((p) => cart.has(p.sku));
  const total = chosen.reduce((sum, p) => sum + p.price, 0);
  $("#bag span").textContent = cart.size;
  panel(
    "Your cart",
    chosen.length
      ? chosen
          .map(
            (p) =>
              `<div class="cartrow"><div>${p.name}<p>$${p.price}</p></div><button data-remove="${p.sku}">Remove</button></div>`,
          )
          .join("") +
          `<div class="cartrow"><b>Subtotal</b><strong>$${total}</strong></div><p>Preview only · No payment</p>`
      : "<p>Your cart is empty.</p>",
  );
  inside.querySelectorAll("[data-remove]").forEach(
    (b) =>
      (b.onclick = () => {
        cart.delete(b.dataset.remove);
        showCart();
      }),
  );
  return { items: [...cart], total };
}
function add({ sku }) {
  if (!stock.some((p) => p.sku === sku)) throw Error("Unknown product");
  cart.add(sku);
  return showCart();
}
$("#bag").onclick = showCart;
document
  .querySelectorAll("[data-buy]")
  .forEach((b) => (b.onclick = () => add({ sku: b.dataset.buy })));
const searchProducts = (input) => searchCatalog(shop, input);
const tools =
  shop === "arc"
    ? []
    : [
        {
          name: "searchProducts",
          description:
            "Search " +
            names[shop] +
            (shop === "form" ? " studio selection" : " catalog") +
            " by model, category or SKU. Prices in USD.",
          inputSchema: {
            type: "object",
            properties: { query: { type: "string" } },
            required: ["query"],
          },
          outputSchema: {
            type: "object",
            properties: {
              store: { type: "string" },
              scope: { type: "string" },
              products: { type: "array", items: { type: "object" } },
            },
            required: ["store", "scope", "products"],
          },
          execute: searchProducts,
        },
        {
          name: "addToCart",
          description:
            "Add one SKU to the visible preview cart. No payment or purchase.",
          inputSchema: {
            type: "object",
            properties: { sku: { type: "string" } },
            required: ["sku"],
          },
          execute: add,
        },
      ];
const context = document.modelContext || navigator.modelContext;
let status = tools.length
  ? "Local preview · WebMCP unavailable"
  : "No tools registered by Arc";
if (context && tools.length) {
  try {
    for (const tool of tools) await context.registerTool(tool);
    status = "WebMCP · 2 tools registered";
  } catch (e) {
    status = "Local preview · registration failed";
  }
}
function inspect() {
  panel(
    names[shop] + " tools",
    "<small>" +
      status +
      "</small>" +
      (tools.length
        ? '<p>searchProducts &nbsp; / &nbsp; addToCart</p><button class="run">Run searchProducts("5070")</button><pre hidden></pre>'
        : "<p>Browse the public catalog or add items using the + button.</p>"),
  );
  if (tools.length)
    $(".run").onclick = async () => {
      const result = await tools[0].execute({ query: "5070" });
      $("pre").hidden = false;
      $("pre").textContent = JSON.stringify(result, null, 2).replace(
        /\n      "spec"/g,
        ' "spec"',
      );
    };
}
$("#tools").onclick = inspect;
if (location.hash === "#tools") inspect();
if (location.hash === "#search") {
  inspect();
  $(".run")?.click();
}
if (location.hash === "#cart") showCart();
