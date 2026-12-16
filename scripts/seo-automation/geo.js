#!/usr/bin/env node
const fs = require('node:fs');
const { parseArgs } = require('node:util');
const { googleAiReport } = require('./google-ai-report');
const { prompts, reviewedChecks, recordObservation, recordSchema } = require('./geo-checks');

const help = `npm run seo:geo -- report [--days 28] [--end-date YYYY-MM-DD] [--country GBR] [--limit 10] [--json]
npm run seo:geo -- prompts
npm run seo:geo -- checks [--source chatgpt] [--country GBR] [--start-date YYYY-MM-DD] [--end-date YYYY-MM-DD] [--limit 20]
npm run seo:geo -- record < reviewed-answer.json
npm run seo:geo -- schema

Report uses read-only Search Console access. Record reads one reviewed observation from stdin.
Prompts, checks, record and schema use local data only. No AI provider API calls.`;

function printReport(report) {
  const { currentRange, previousRange } = report;
  console.log(report.source, '·', report.country, currentRange.startDate, 'to', currentRange.endDate);
  if (previousRange) console.log('Previous period', previousRange.startDate, 'to', previousRange.endDate);
  const display = rows => console.table(rows.map(({ key, current, previous }) => ({
    pageOrMarket: key, AIclicks: current?.aiClicks ?? '—', priorAIclicks: previous?.aiClicks ?? '—',
    AIimpressions: current?.aiImpressions ?? '—', priorAIimpressions: previous?.aiImpressions ?? '—',
    allClicks: current?.webClicks ?? '—', allImpressions: current?.webImpressions ?? '—',
    'AI clicks % of all': current?.aiClickSharePct ?? '—'
  })));
  for (const note of report.notes) console.log(note);
  display([report.site]);
  for (const [group, rows] of Object.entries({ ...report.focus, locales: report.locales,
    pages: report.pages, countries: report.countries })) {
    if (rows.length) {
      console.log(group);
      display(rows);
    }
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      'start-date': { type: 'string' }, 'end-date': { type: 'string' },
      source: { type: 'string' }, country: { type: 'string' }, limit: { type: 'string' },
      days: { type: 'string' }, json: { type: 'boolean' }, help: { type: 'boolean' }
    }
  });
  if (values.help) return console.log(help);
  const [command = 'report'] = positionals;
  const output = result => console.log(JSON.stringify(result, null, 2));
  const options = { country: values.country, endDate: values['end-date'],
    limit: values.limit === undefined ? undefined : Number(values.limit) };
  if (positionals.length > 1) throw new Error(help);
  switch (command) {
    case 'report': {
      if (values['start-date'] || values.source) throw new Error('Report accepts --days and --end-date. Use --source with checks.');
      const report = await googleAiReport({ ...options, days: values.days === undefined ? 28 : Number(values.days) });
      return values.json ? output(report) : printReport(report);
    }
    case 'prompts': return output(prompts);
    case 'schema': return output(recordSchema);
    case 'checks':
      return output(reviewedChecks({ ...options, startDate: values['start-date'], source: values.source }));
    case 'record': {
      if (process.stdin.isTTY) throw new Error('Pipe a reviewed observation to stdin. Run schema to see the fields.');
      const content = fs.readFileSync(0, 'utf8').trim();
      let entry;
      try { entry = JSON.parse(content); } catch { throw new Error('Expected a single JSON observation on stdin.'); }
      return output(recordObservation(entry));
    }
    default: throw new Error(help);
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
