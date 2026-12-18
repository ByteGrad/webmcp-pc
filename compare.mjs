import { parts, names, products } from "./catalog.mjs";
import { searchCatalog } from "./scope.mjs";
export const history = [
  ["Sep 1", 579],
  ["Sep 15", 569],
  ["Oct 1", 549],
  ["Oct 15", 569],
  ["Nov 1", 549],
  ["Nov 15", 529],
  ["Nov 29", 539],
  ["Dec 1", 799],
  ["Dec 8", 799],
];
export function validate(data, shop) {
  if (!Array.isArray(data) || data.length !== 9)
    throw Error("Expected 9 listings from " + shop);
  return products(shop).map(({ sku, name, spec, price }) => {
    const row = data.find((r) => r.sku === sku);
    if (
      !row ||
      row.shop?.toLowerCase() !== shop ||
      row.name !== name ||
      row.spec !== spec ||
      Number(row.price) !== price
    )
      throw Error("Check " + shop + " " + sku);
    return {
      shop,
      sku: row.sku,
      name: row.name,
      spec: row.spec,
      price: Number(row.price),
    };
  });
}
export const toolRows = ["volt", "form"].flatMap((shop) =>
  searchCatalog(shop).products.map((p) => ({ ...p, shop })),
);
export function build(rows, sku = "DU2") {
  const selected = parts
    .filter(([id, , type]) => type !== "Graphics" || id === sku)
    .map(
      ([id]) =>
        rows.filter((r) => r.sku === id).sort((a, b) => a.price - b.price)[0],
    );
  if (selected.length !== 7 || selected.some((r) => !r))
    throw Error("Incomplete build");
  const length = Number(selected[0].spec.match(/(\d+) mm/)[1]);
  const limit = Number(selected[6].spec.match(/(\d+) mm/)[1]);
  const total = selected.reduce((sum, row) => sum + row.price, 0);
  return { selected, total, length, limit, fits: length <= limit };
}
