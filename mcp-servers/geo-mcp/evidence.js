const { dateIsValid } = require('../../scripts/seo-automation/google-ai-report');

// The default report covers 28 days. Never describe older snapshots as current
// recommendations. Historical rows remain accessible via the raw data tools.
const WINDOW_DAYS = 28;
const ageInDays = (date, today) => (Date.parse(today) - Date.parse(date)) / 86400000;
const day = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles' }).format(new Date());

function snapshot(data, today = day()) {
  const { startDate, endDate } = data?.date_range || {};
  const valid = dateIsValid(startDate) && dateIsValid(endDate) && startDate <= endDate && endDate <= today;
  const ageDays = valid ? ageInDays(endDate, today) : null;
  const rows = data?.rows?.length || 0;
  return {
    startDate: startDate || null, endDate: endDate || null, ageDays, rows,
    status: !rows ? 'missing' : !valid ? 'unknown' : ageDays >= WINDOW_DAYS ? 'stale' : 'recent'
  };
}

function localEvidence(data, metrics, today = day()) {
  const search = snapshot(data, today);
  const recent = metrics.filter(row => dateIsValid(row.date) && row.date <= today &&
    ageInDays(row.date, today) < WINDOW_DAYS && typeof row.brand_mentioned === 'boolean' && row.query?.trim());
  const queries = search.status === 'recent' ? data : null;
  const rows = queries?.rows || [];
  const terms = new Set(rows.map(row => row.keys[0].trim().toLowerCase()));
  const inPeriod = queries ? metrics.filter(row => dateIsValid(row.date) && row.date >= search.startDate &&
    row.date <= search.endDate && typeof row.brand_mentioned === 'boolean' && row.query?.trim()) : [];
  const tested = new Set(inPeriod.map(row => row.query.trim().toLowerCase()));
  const matched = [...tested].filter(term => terms.has(term)).length;
  const notes = [
    'Cached search rows and historical model imports only. Reviewed answers and Google AI exposure are separate datasets.',
    'A query missing from either dataset is unreported. Missing rows cannot establish rank or absence of mentions.'
  ];
  if (!queries) notes.push('Search snapshot is ' + search.status + '. Refresh the query export before comparing results.');
  if (!recent.length) notes.push('No recent model observations are available for recommendations.');
  if (!matched) notes.push('No comparable queries in the same reporting period.');
  return {
    queries, recent, inPeriod,
    evidence: {
      search, asOf: today, freshnessWindowDays: WINDOW_DAYS,
      normalizedRows: metrics.length, recentModelRows: recent.length,
      comparablePeriodRows: inPeriod.length, matchedQueries: matched,
      unreportedSearchQueries: tested.size - matched,
      untestedSearchQueries: terms.size - matched, notes
    }
  };
}

module.exports = { localEvidence, snapshot };
