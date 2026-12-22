# Will WebMCP kill web scraping?

[Open Rig Index](https://bytegrad.github.io/webmcp-pc/) · [Codex prompts](prompts.md) · [WebMCP guide](https://developer.chrome.com/docs/ai/webmcp) · [Bright Data CLI](https://docs.brightdata.com/products/cli/commands)

Compare a fixed seven-part PC under $1,500 using two sources. One switches between the stores' actual search handlers. The other reads a snapshot collected with [Bright Data Scraper Studio](https://brightdata.com/products/web-scraper/studio) (sponsored). This is a controlled example with ByteGrad training stores, original AI-generated hardware illustrations, authored prices and no checkout. Do not use the numbers as shopping advice.

## Try it
1. [Volt](https://bytegrad.github.io/webmcp-pc/volt/) exposes the full catalog. Click Tools and run the 5070 search. The 264 mm Duo fits the selected case, the 328 mm Apex exceeds its 310 mm clearance.
2. [Form](https://bytegrad.github.io/webmcp-pc/form/) exposes a studio selection. Close the tool panel to see the other cards.
3. [Arc](https://bytegrad.github.io/webmcp-pc/arc/) has no WebMCP tools. Compare its listing with the [list redesign](https://bytegrad.github.io/webmcp-pc/refresh/).
4. Compare the WebMCP and Bright Data tabs. The app picks the lowest offer per identical SKU before tax with free shipping. Only GPU clearance is checked. The history is illustrative except for the last price from the Arc listing. No background collection runs.

The store Tools panel calls the same local handler that a supporting browser can register through WebMCP. It reports when registration is unavailable. The comparison reuses that logic directly, without invoking an agent or doing live cross-tab calls. Inspect store.mjs and scope.mjs for the interface. In a WebMCP-enabled agent use the first two [prompts](prompts.md) for native calls.

## Run locally
From this directory with a recent Node.js and Python 3, no npm install needed for the app.

```sh
node test.mjs
python3 -m http.server 5194 --bind 127.0.0.1
```

Open http://127.0.0.1:5194/ . To edit the controlled stores change catalog.mjs and run node build.mjs. The validation intentionally checks against the controlled catalog and rejects missing, duplicate or altered prices. Update tests when changing the scenario.

## Optional live refresh

Bright Data sponsored the tutorial. You need your own account for live extraction. Review [usage limits](https://docs.brightdata.com/general/account/billing-and-pricing/free-tier) before running. Only extract these public ByteGrad examples. The first generation can take several minutes.

```sh
npx --yes --package @brightdata/cli@0.4.3 bdata login
bash demo.sh create
bash demo.sh collect
bash demo.sh check
```

Open the CLI output to see the actual bdata commands and formatted rows. The collector reads one listing page per store. The import updates offers.json only after all 27 rows validate. Reload the local browser to use your run. The list redesign may already work with your generated collector. If the check reports missing rows, inspect .runs/refresh.json, rule out network or account errors, then run `bash demo.sh heal`. Review the proposal and Collector ID before choosing `bash demo.sh approve`. That explicitly saves the manual repair and rechecks both layouts. The script leaves automatic healing rules unchanged. Never commit .runs, credentials or account exports.

Fonts are bundled locally with their licenses in assets/.
