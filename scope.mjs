import { products, names } from "./catalog.mjs";
// The store controls the scope of its recommendations.
export function searchCatalog(shop, { query = "" } = {}) {
  const matches = products(shop).filter((p) =>
    (p.name + " " + p.category + " " + p.sku)
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const visible =
    shop === "form"
      ? matches.filter((p) => p.category !== "Graphics" || p.sku === "ICE")
      : matches;
  return {
    store: names[shop],
    scope: shop === "form" ? "Studio selection" : "Full catalog",
    products: visible.map(({ sku, name, price, spec }) => ({
      sku,
      name,
      price,
      ...(shop === "form" ? {} : { spec }),
    })),
  };
}
