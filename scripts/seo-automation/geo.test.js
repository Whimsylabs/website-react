const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { googleAiReport } = require('./google-ai-report');
const { localEvidence } = require('../../mcp-servers/geo-mcp/evidence');
const { recordObservation, reviewedChecks, prompts } = require('./geo-checks');

const dateRows = [{ keys: ['2026-12-09'] }];
const row = (key, clicks, impressions) => ({ keys: [key], clicks, impressions });
const sample = async ({ scope, dimensions, endDate, dataState }) => {
  assert.equal(dataState, 'final');
  if (dimensions[0] === 'date') return dateRows;
  const ai = scope === 'generativeAi';
  const previous = endDate !== '2026-12-09';
  if (!dimensions.length) {
    return ai ? [{ clicks: previous ? 3 : 5, impressions: 200 }] : [{ clicks: 20, impressions: 400 }];
  }
  if (dimensions[0] === 'country') return [row('gbr', ai ? 2 : 8, 35)];
  return [
    row('https://whimsylabs.ai/fr/chemistry/', 1, 80),
    row('https://whimsylabs.ai/chemistry/', 1, 20),
    row('https://whimsylabs.ai/industrial/', 0, ai ? 2 : 3),
    row('https://whimsylabs.ai/experiment-builder/', 2, 20),
    row('https://whimsylabs.ai/es/experiment-builder/', 1, 10),
    ...(ai ? [] : [row('https://whimsylabs.ai/students/circuits/', 5, 20)])
  ];
};

test('live report uses inclusive final dates and property totals, plus independent locale and route groupings', async () => {
  const report = await googleAiReport({limit: 1}, sample);
  assert.deepEqual(report.currentRange, {startDate: '2026-11-12', endDate: '2026-12-09'});
  assert.deepEqual(report.previousRange, {startDate: '2026-10-15', endDate: '2026-11-11'});
  assert.equal(report.site.current.aiClickSharePct, 25);
  assert.equal(report.site.current.aiCtrPct, 2.5);
  assert.equal(report.site.aiClicksChange, 2);
  assert.equal(report.locales.find(r => r.key === 'es').current.aiClicks, 1);
  assert.equal(report.countries[0].key, 'GBR');
  assert.equal(report.focus.subjects.find(r => r.key === '/chemistry/').current.aiImpressions, 100);
  assert.equal(report.focus.educators.find(r => r.key === '/experiment-builder/').current.aiClicks, 3);
  assert.equal(report.focus.industry[0].current.aiClicks, 0);
  assert.equal(report.focus.industry[0].current.aiClickSharePct, null);
  assert.equal(report.focus.students.find(r => r.key === '/students/circuits/').current.aiClicks, null);
  assert.equal(report.focus.students.find(r => r.key === '/students/').current, null);
  assert.equal(report.pages.length, 1);
});

test('date coverage is checked independently for web and AI', async () => {
  const delayed = request => request.scope === 'generativeAi' && request.dimensions[0] === 'date'
    ? Promise.resolve([{ keys: ['2026-12-07'] }])
    : request.dimensions[0] === 'date' ? Promise.resolve([{keys:['2026-12-07']}, ...dateRows]) : sample(request);
  const report = await googleAiReport({}, delayed);
  assert.equal(report.latestReportedDays.overall, '2026-12-09');
  assert.equal(report.currentRange.endDate, '2026-12-07');
  const partial = await googleAiReport({ endDate: '2026-12-09' }, delayed);
  assert.equal(partial.previousRange, null);
  assert.equal(partial.site.aiClicksChange, undefined);
  const absent = await googleAiReport({}, request => request.scope === 'generativeAi'
    ? Promise.resolve([]) : sample(request));
  assert.equal(absent.latestReportedDays.generativeAi, null);
  assert.equal(absent.site.current.aiClicks, null);
  assert.equal(absent.previousRange, null);
});

test('stale snapshots and unreported queries cannot establish a ranking gap', () => {
  const data = { date_range: { startDate: '2026-11-01', endDate: '2026-11-28' }, rows: [row('Teacher', 1, 35)] };
  const observations = [
    { date: '2026-08-01', query: 'Teacher', brand_mentioned: true },
    { date: '2026-11-22', query: 'Other', brand_mentioned: true }
  ];
  const current = localEvidence(data, observations, '2026-12-01');
  assert.equal(current.inPeriod.length, 1);
  assert.equal(current.evidence.unreportedSearchQueries, 1);
  assert.equal(current.evidence.matchedQueries, 0);
  const old = localEvidence(data, observations, '2027-01-15');
  assert.equal(old.evidence.search.status, 'stale');
  assert.equal(old.queries, null);
  assert.equal(old.recent.length, 0);
  assert.equal(old.inPeriod.length, 0);
});

test('market filters and the AI reporting start apply equally to both datasets', async () => {
  const report = await googleAiReport({days: 7, endDate:'2026-05-24', country:'GBR'}, async request => {
    if (request.dimensions[0] !== 'date') {
      assert.equal(request.dimensionFilterGroups[0].filters[0].expression, 'gbr');
      assert.notEqual(request.dimensions[0], 'country');
    }
    return sample(request);
  });
  assert.equal(report.previousRange, null);
  assert.equal(report.site.previous, null);
  await assert.rejects(googleAiReport({endDate:'2026-12-10'}, sample), /Final web data/);
  await assert.rejects(googleAiReport({endDate:'2026-02-30'}, sample), /YYYY-MM-DD/);
  await assert.rejects(googleAiReport({endDate:'2026-05-17'}, sample), /starts on/);
});

test('ordinary search results and failed reads cannot masquerade as AI observations', async () => {
  await assert.rejects(googleAiReport({}, request =>
    request.scope === 'generativeAi' ? Promise.resolve([{position: 5}]) : sample(request)
  ), /average positions/);
  await assert.rejects(googleAiReport({}, async request => {
    if (request.scope === 'generativeAi') throw new Error('offline');
    return sample(request);
  }), /offline/);
});

test('reviewed answers distinguish recommendations, names and citations and deduplicate retries', t => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'geo-review-'));
  t.after(() => {
    for (const entry of fs.readdirSync(folder)) fs.unlinkSync(path.join(folder, entry));
    fs.rmdirSync(folder);
  });
  const check = {
    promptId: 'build', source: 'copilot', country: 'GBR', observedAt: '2025-12-03T12:00:00Z',
    mentioned: true, recommended: false, accuracy: 'partial', issues: ['replay'],
    citations: ['https://whimsylabs.ai.evil.example/?value=whimsylabs.ai']
  };
  assert.equal(recordObservation(check, folder).recorded, true);
  assert.equal(recordObservation(check, folder).duplicate, true);
  assert.throws(() => recordObservation({...check, accuracy:'inaccurate'}, folder), /already exists/);
  assert.throws(() => recordObservation({...check, mentioned:false, recommended:true}, folder), /missing brand/);
  recordObservation({...check, promptId:'skills', citations:['https://whimsylabs.ai/faq/?tracking=discard']}, folder);
  const result = reviewedChecks({country: 'gbr'}, folder);
  assert.equal(result.checks, 2);
  assert.equal(result.summary.find(q => q.promptId === 'build').directCitations, 0);
  assert.equal(result.summary.find(q => q.promptId === 'skills').directCitations, 1);
  assert.deepEqual(result.latest.find(q => q.promptId === 'skills').citations, ['https://whimsylabs.ai/faq/']);
  assert.equal(result.summary.find(q => q.promptId === 'skills').recommendations, 0);
  assert.equal(reviewedChecks({country:'usa'}, folder).checks, 0);
  assert.ok(prompts.every(p => !/whimsy|safelab/i.test(p.question)));
});

test('the MCP server advertises Google reports and reviewed answers with its existing tools', async t => {
  const server = path.resolve(__dirname, '../../mcp-servers/geo-mcp');
  const { Client } = require(require.resolve('@modelcontextprotocol/sdk/client/index.js', {paths: [server]}));
  const { StdioClientTransport } = require(require.resolve('@modelcontextprotocol/sdk/client/stdio.js', {paths: [server]}));
  const client = new Client({name: 'integration', version: '1.0'});
  await client.connect(new StdioClientTransport({command: process.execPath, args: [path.join(server, 'index.js')]}));
  t.after(() => client.close());
  const names = (await client.listTools()).tools.map(t => t.name);
  for (const expected of ['get_geo_metrics', 'get_google_ai_performance', 'get_geo_prompts', 'get_geo_checks', 'record_geo_check']) {
    assert.ok(names.includes(expected));
  }
  const response = await client.callTool({name: 'get_geo_prompts', arguments: {}});
  assert.deepEqual(JSON.parse(response.content[0].text), prompts);
});
