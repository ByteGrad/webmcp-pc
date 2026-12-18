export const names = { volt: "Volt", form: "Form", arc: "Arc" };
export const parts = [
  ["AX3", "RTX 5070 Apex", "Graphics", "12 GB GDDR7 · 328 mm"],
  ["DU2", "RTX 5070 Duo", "Graphics", "12 GB GDDR7 · 264 mm"],
  ["ICE", "RTX 5070 Ice", "Graphics", "12 GB GDDR7 · 282 mm"],
  ["R76", "Ryzen 5 7600", "Processor", "AM5 · Cooler included"],
  ["B65", "B650 Core", "Motherboard", "AM5 · DDR5 · ATX"],
  ["D32", "Vector 32 GB", "Memory", "DDR5 · 2 × 16 GB"],
  ["N20", "Stride 2 TB", "Storage", "M.2 · PCIe 4.0"],
  ["P75", "Ion 750 W", "Power", "ATX 3.1 · 80 Plus Gold"],
  ["M30", "Mesh 300", "Case", "ATX · GPU up to 310 mm"],
];
export const prices = {
  volt: [639, 599, 629, 209, 169, 109, 119, 109, 129],
  form: [669, 579, 649, 219, 159, 99, 125, 119, 139],
  arc: [619, 559, 599, 199, 179, 119, 99, 99, 119],
};
export const orders = { volt: [1, 0, 2], form: [2, 1, 0], arc: [1, 2, 0] };
export function products(shop) {
  return [...orders[shop], 3, 4, 5, 6, 7, 8].map((i) => {
    const [sku, name, category, spec] = parts[i];
    return { shop, sku, name, category, spec, price: prices[shop][i], i };
  });
}
