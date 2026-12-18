#!/bin/bash
set -euo pipefail
umask 077
cd "$(dirname "$0")"
mkdir -p .runs
base=https://bytegrad.github.io/webmcp-pc
bdata(){ npx --yes --package @brightdata/cli@0.4.3 bdata "$@"; }
collector(){
 node -e "const r=require('./.runs/create.json');if(r.status!=='done'||!/^c_[a-zA-Z0-9_-]+$/.test(r.collector_id))throw Error('Check create status');console.log(r.collector_id)"
}
run_store(){
 echo "bdata scraper run $id $base/$1/ --pretty -o .runs/$1.json"
 bdata scraper run "$id" "$base/$1/" --pretty -o ".runs/$1.json"
 node check.mjs ".runs/$1.json" "${2:-$1}"
}
case "${1:-}" in
 create)
  if [[ -e .runs/create.json || -e .runs/creation-started ]];then echo "Creation already started. Inspect .runs first.";exit 1;fi
  touch .runs/creation-started
  bdata scraper create "$base/volt/" 'Extract one row per product article in the catalog. For each of the nine article elements return sku (text of .sku), name (h2), price (current USD integer in .amount b, never the crossed-out price), spec (p), and shop (body data-shop). Read static HTML, no links or clicks. Use only visible article listings.' --name 'WebMCP PC catalog' --pretty -o .runs/create.json
  collector;;
 collect)
  id=$(collector)
  for s in volt form arc; do run_store "$s";done
  node import.mjs && node test.mjs;;
 check)
  id=$(collector)
  run_store refresh arc;;
 heal)
  id=$(collector)
  if [[ ! -s .runs/refresh.json || -e .runs/heal.json ]];then echo "Review the redesign run and any existing repair first.";exit 1;fi
  if node check.mjs .runs/refresh.json arc >/dev/null 2>&1;then echo "Redesign already supported.";exit 0;fi
  bdata scraper heal "$id" 'Support the redesigned public page https://bytegrad.github.io/webmcp-pc/refresh/ as well as the original pages. Keep the existing article extraction. If there are no article elements, use #catalog li instead. For each li get sku from its id, name from h2, spec from p, price from .amount b (integer dollars), shop from body data-shop. Return the same nine records for Arc on both layouts. Use https://bytegrad.github.io/webmcp-pc/refresh/ to test.' --url "$base/refresh/" --pretty -o .runs/heal.json
  node -p "require('./.runs/heal.json')";;
 approve)
  id=$(collector)
  node -e "const r=require('./.runs/heal.json');if(r.status!=='awaiting_approval'||r.collector_id!==process.argv[1]||require('fs').existsSync('.runs/approved.json'))process.exit(1)" "$id"
  bdata scraper approve "$id" --auto-save --pretty -o .runs/approved.json
  run_store refresh arc
  run_store arc;;
 *) echo 'Use bash demo.sh create | collect | check | heal | approve';exit 1;;
esac
