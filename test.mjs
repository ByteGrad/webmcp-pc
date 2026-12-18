import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { products, names } from "./catalog.mjs";
import { searchCatalog } from "./scope.mjs";
import { build, validate, toolRows, history } from "./compare.mjs";
const offers = JSON.parse(readFileSync("offers.json"));
for (const shop of Object.keys(names)) {
  const listings = offers.filter((p) => p.shop === shop);
  assert.equal(validate(listings, shop).length, 9);
  assert.throws(() => validate([...listings.slice(1), listings[1]], shop));
  assert.throws(() => validate(listings.slice(1), shop));
  assert.throws(() =>
    validate(
      listings.map((r) => ({ ...r, price: 799 })),
      shop,
    ),
  );
}
assert.equal(offers.length, 27);
assert.equal(toolRows.length, 16);
assert.equal(searchCatalog("volt", { query: "5070" }).products.length, 3);
assert.deepEqual(
  searchCatalog("form", { query: "5070" }).products.map((p) => p.price),
  [649],
);
assert.equal(products("form").find((p) => p.sku === "DU2").price, 579);
assert.equal(build(toolRows).total, 1423);
assert.equal(build(offers).total, 1333);
assert.deepEqual(
  build(toolRows).selected.map((r) => r.sku),
  build(offers).selected.map((r) => r.sku),
);
assert.equal(build(offers).fits, true);
assert.equal(build(offers, "AX3").fits, false);
assert.equal(
  build(offers).selected[0].price - Math.min(...history.map((p) => p[1])),
  30,
);
console.log(
  "Verified all three catalogs, scopes, prices, matching SKUs, clearance and history.",
);
