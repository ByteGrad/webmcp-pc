import { readFileSync } from "node:fs";
import { validate } from "./compare.mjs";
const [path, shop] = process.argv.slice(2);
const raw = JSON.parse(readFileSync(path));
const rows = validate(raw, shop);
console.log(
  JSON.stringify(
    rows.filter((p) => p.name.includes("5070")),
    null,
    2,
  ),
);
console.log("✓ " + rows.length + " verified offers from " + shop);
