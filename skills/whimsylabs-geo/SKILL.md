---
name: whimsylabs-geo
description: Measure WhimsyLabs visibility in Google AI features, compare periods and markets, and review real AI citations, product recommendations and inaccuracies for educators, SafeLab and students.
---

From the website repository, use the WhimsyLabs GEO MCP server or the matching CLI below. A running server may need restarting to discover new tools.

In Windows PowerShell use `npm.cmd` if script execution is disabled. To record a reviewed observation stored outside the repository, run `Get-Content -Raw -Encoding UTF8 -LiteralPath $path | npm.cmd run --silent seo:geo -- record` with `$path` set to its JSON file.

## Google visibility

Use `get_google_ai_performance` or `npm run --silent seo:geo -- report --days 28 --json`. Optional arguments are `country` (such as GBR), `endDate` (CLI `--end-date YYYY-MM-DD`) and `limit`. Omit country for the international breakdown. The CLI reads the existing Search Console service account in `secret/gsc-service-account.json`. Never print credentials.

Report the dates and compare equal complete periods. Google's `generativeAi` web scope includes AI Overviews and AI Mode. The property total includes AI clicks. Use the property row for shares. Page, focus and language sums can differ from property totals. A missing row is unreported. Check the live URL, sitemap and indexing before interpreting a gap. Query-level AI data and position are unavailable. [Google API contract](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)

Compare the three subject pages with the educator, industry and student pages in `focus`. Review both impressions and clicks. A new route needs time to be indexed before its exposure is comparable.

## Answer quality

Use `get_geo_prompts` or `npm run --silent seo:geo -- prompts` for the repeatable unbranded questions. Inspect `get_geo_checks` or `npm run --silent seo:geo -- checks` to see reviewed results and untested prompts. Optional filters include source, country, start date and end date.

When checking an answer, use an actual search-enabled assistant with a fresh context and the exact prompt. Record its source, UTC time and market. Check claims against current product evidence. Confirm that a SafeLab mention refers to WhimsyLabs. Count a brand mention, a direct citation and an explicit recommendation independently. A cited website alone does not establish endorsement. Keep an unavailable provider untested.

For requested tracking, use `record_geo_check` or pipe a single JSON record to `npm run --silent seo:geo -- record`. Run `npm run --silent seo:geo -- schema` to inspect fields. Supply public source links only. Omit personal details and private answer URLs. Files live under ignored `data/geo-metrics/reviewed/`. An identical retry is safe. Historical imports and generic model runs in `get_geo_metrics` are a different population.

Prioritise the buyer questions with weak visibility, missing evidence or misrepresentation. Tie each proposed change to a page and a measurable outcome such as school trials, SafeLab enquiries or pupil-to-teacher shares. Treat clicks as discovery and use separately available conversion data for outcomes.
