# Codex prompts
Use a fresh clone for a fresh collector. The comparison works from the included snapshot without running any prompts. Paid usage may apply to live extraction. Sign in to the Bright Data CLI off camera first. Only these ByteGrad catalogs are part of the exercise.

## Search
Use only the in-app browser. Open https://bytegrad.github.io/webmcp-pc/volt/ and call its WebMCP searchProducts tool with query "5070". Give me the three names, prices and lengths. Add the shortest card to the preview cart through WebMCP. Stop there. No checkout.

## Compare the tool
Open https://bytegrad.github.io/webmcp-pc/form/ in the in-app browser. Use only its WebMCP searchProducts tool with query "5070". Show the unmodified result, including the scope.

## Extract
In this repo, use the Bright Data CLI to create one scraper for our public PC catalogs. Run bash demo.sh create, then bash demo.sh collect. Expand the terminal output, show me the Collector ID and pretty-print the three Form graphics cards. Report the two basket totals. Stop on any error. Do not edit the implementation or use another site.

## Redesign
Run bash demo.sh check to test the same scraper on our Arc redesign. If all nine offers validate, stop. If the layout changed and the product rows are missing, run bash demo.sh heal. Show me the proposed repair and preview. Wait for my review before saving anything.

## After review only
I reviewed the proposed fix. Run bash demo.sh approve to save it and check both Arc layouts. Confirm the Collector ID stayed the same and report the Duo price on both.
