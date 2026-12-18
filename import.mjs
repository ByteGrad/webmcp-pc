import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { validate } from "./compare.mjs";
const [path = ".runs"] = process.argv.slice(2);
const out = ["volt", "form", "arc"].flatMap((shop) => {
  const raw = JSON.parse(readFileSync(path + "/" + shop + ".json", "utf8"));
  return validate(raw, shop);
});
writeFileSync("offers.tmp", JSON.stringify(out, null, 2) + "\n");
renameSync("offers.tmp", "offers.json");
console.log(
  "Verified and imported " + out.length + " offers. Reload the comparison.",
);
