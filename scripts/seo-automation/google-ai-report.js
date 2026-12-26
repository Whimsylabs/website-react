// Google reports generative AI as a subset of overall web performance.
// https://developers.google.com/webmaster-tools/v1/searchanalytics/query
const path = require('node:path');

const SITE = 'sc-domain:whimsylabs.ai';
const AI_START = '2026-05-18';
const ROW_LIMIT = 25000;
const focusPages = {
  subjects: ['/physics/', '/chemistry/', '/biology/'],
  educators: ['/services/', '/educators/', '/ai-grading/', '/free-virtual-labs/', '/experiment-builder/', '/practical-skills-assessment/',
    '/ai-assessment/', '/gcse-required-practicals/', '/school-pricing/', '/school-trial/',
    '/choose-virtual-lab/'],
  industry: ['/industrial/'],
  students: ['/free-labs/', '/students/', '/students/circuits/', '/students/titration/', '/students/microscopy/', '/students/water-displacement/']
};

function offset(day, shift) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + shift);
  return date.toISOString().slice(0, 10);
}

function dateIsValid(day) {
  return typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(day)) && offset(day, 0) === day;
}

function googleReader() {
  const { google } = require('googleapis');
  const auth = new google.auth.GoogleAuth({
    keyFile: path.resolve(__dirname, '../../secret/gsc-service-account.json'),
    scopes: ['https://www.googleapis.com/auth/webmasters.readonly']
  });
  const client = google.searchconsole({ version: 'v1', auth });
  return async requestBody => {
    try {
      const { data } = await client.searchanalytics.query({ siteUrl: SITE, requestBody },
        { timeout: 20000, retry: false });
      return data.rows || [];
    } catch (error) {
      // The raw Google client error can include the authenticated request.
      const code = error.response?.status || error.code;
      if (code === 'ENOENT') throw new Error('Missing secret/gsc-service-account.json.');
      const safeCode = /^[A-Z0-9_]{2,24}$/.test(String(code)) ? code : 'unavailable';
      throw new Error(`Google Search Console request failed (${safeCode}). Check service account access to ${SITE} and network availability.`);
    }
  };
}

async function latestReportedDays(read) {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles' }).format(new Date());
  const dates = async scope => {
    const rows = await read({ startDate: offset(today, -13), endDate: today, type: 'web',
      scope, dataState: 'final', dimensions: ['date'] });
    if (scope === 'generativeAi' && rows.some(row => row.position != null)) {
      throw new Error('Google returned average positions for an AI request. Verify that the generativeAi scope is supported.');
    }
    return rows.map(row => row.keys?.[0]).filter(dateIsValid).sort();
  };
  const [web, ai] = await Promise.all([dates('overall'), dates('generativeAi')]);
  if (!web.length) throw new Error('No final web data found in the past two weeks.');
  return {
    overall: web.at(-1),
    generativeAi: ai.at(-1) || null,
    common: web.filter(date => ai.includes(date)).at(-1) || null
  };
}

function groupPath(address) {
  const url = new URL(address);
  const locale = url.pathname.match(/^\/(es|fr|de|jp)(?=\/|$)/)?.[1] || 'en';
  const route = locale === 'en' ? url.pathname : url.pathname.slice(3) || '/';
  // A domain property also covers subdomains. Keep their URLs separate from
  // canonical WhimsyLabs pages, even when the paths are identical.
  if (url.origin !== 'https://whimsylabs.ai') return { page: url.origin + url.pathname };
  return { page: url.pathname, locale, route };
}

function countRows(rows, group) {
  const totals = new Map();
  for (const row of rows) {
    const key = group(row.keys?.[0]);
    if (!key) continue;
    const entry = totals.get(key) || { clicks: 0, impressions: 0 };
    entry.clicks += row.clicks;
    entry.impressions += row.impressions;
    totals.set(key, entry);
  }
  return totals;
}

function pct(numerator, denominator) {
  return numerator == null || !denominator ? null : Number((100 * numerator / denominator).toFixed(2));
}

function metrics(ai, all) {
  if (!ai && !all) return null;
  return {
    aiClicks: ai?.clicks ?? null, aiImpressions: ai?.impressions ?? null,
    webClicks: all?.clicks ?? null, webImpressions: all?.impressions ?? null,
    aiCtrPct: pct(ai?.clicks, ai?.impressions),
    aiClickSharePct: pct(ai?.clicks, all?.clicks),
    aiImpressionSharePct: pct(ai?.impressions, all?.impressions)
  };
}

function compare(current, previous) {
  const result = { current, previous };
  if (current && previous) {
    for (const key of ['aiClicks', 'aiImpressions']) {
      if (current[key] != null && previous[key] != null) {
        result[key + 'Change'] = current[key] - previous[key];
      }
    }
  }
  return result;
}

async function fetchPeriod(read, range, country) {
  const base = { ...range, type: 'web', dataState: 'final', rowLimit: ROW_LIMIT };
  if (country) {
    base.dimensionFilterGroups = [{ filters: [{ dimension: 'country', operator: 'equals', expression: country }] }];
  }
  const scopes = ['overall', 'generativeAi'];
  const groups = country ? ['site', 'page'] : ['site', 'page', 'country'];
  const datasets = {};
  const requests = [];
  for (const scope of scopes) {
    datasets[scope] = {};
    for (const group of groups) {
      const dimensions = group === 'site' ? [] : [group];
      requests.push(read({ ...base, scope, dimensions }).then(rows => {
        if (rows.length >= ROW_LIMIT) throw new Error('Search Console row limit reached. Narrow the period or country.');
        if (scope === 'generativeAi' && rows.some(row => row.position != null)) {
          throw new Error('Google returned average positions for an AI request. Verify that the generativeAi scope is supported.');
        }
        datasets[scope][group] = rows;
      }));
    }
  }
  const completed = await Promise.allSettled(requests);
  const failed = completed.find(result => result.status === 'rejected');
  if (failed) throw failed.reason;
  return datasets;
}

function summarize(period, group, keyFor) {
  if (!period) return new Map();
  const ai = countRows(period.generativeAi[group], keyFor);
  const all = countRows(period.overall[group], keyFor);
  const names = new Set([...ai.keys(), ...all.keys()]);
  return new Map([...names].map(key => [key, metrics(ai.get(key), all.get(key))]));
}

function breakdown(current, previous, group, keyFor, forcedKeys) {
  const now = summarize(current, group, keyFor);
  const before = summarize(previous, group, keyFor);
  const keys = forcedKeys || [...new Set([...now.keys(), ...before.keys()])];
  return keys.map(key => ({
    key, ...compare(now.get(key) || null, before.get(key) || null)
  })).sort((a, b) => (b.current?.aiClicks ?? -1) - (a.current?.aiClicks ?? -1) ||
    (b.current?.aiImpressions ?? 0) - (a.current?.aiImpressions ?? 0) ||
    (b.current?.webClicks ?? 0) - (a.current?.webClicks ?? 0));
}

async function googleAiReport(options = {}, read = googleReader()) {
  const { days = 28, endDate, limit = 10 } = options;
  if (!Number.isInteger(days) || days < 1 || days > 365) throw new Error('Use 1–365 days.');
  if (!Number.isInteger(limit) || limit < 1 || limit > 500) throw new Error('Use a limit of 1–500 rows.');
  if (endDate !== undefined && !dateIsValid(endDate)) throw new Error('Use an end date in YYYY-MM-DD format.');
  if (options.country !== undefined && (typeof options.country !== 'string' || !/^[a-z]{3}$/i.test(options.country))) {
    throw new Error('Use a three-letter country code such as GBR.');
  }
  const country = options.country?.toLowerCase();
  const latest = await latestReportedDays(read);
  const end = endDate || latest.common || latest.overall;
  if (end > latest.overall) throw new Error(`Final web data is available through ${latest.overall}.`);
  const uncertain = !latest.common || end > latest.common;
  const currentRange = { startDate: offset(end, 1 - days), endDate: end };
  if (currentRange.startDate < AI_START) throw new Error(`Google AI reporting starts on ${AI_START}. Shorten the period.`);
  const previousStart = offset(currentRange.startDate, -days);
  const previousRange = uncertain || previousStart < AI_START ? null :
    { startDate: previousStart, endDate: offset(currentRange.startDate, -1) };
  const current = await fetchPeriod(read, currentRange, country);
  const previous = previousRange && await fetchPeriod(read, previousRange, country);
  const pages = breakdown(current, previous, 'page', url => groupPath(url).page);
  const countries = country ? [] : breakdown(current, previous, 'country', key => key.toUpperCase());
  const byRoute = url => groupPath(url).route;
  const focus = {};
  for (const [category, paths] of Object.entries(focusPages)) {
    focus[category] = breakdown(current, previous, 'page', byRoute, paths);
  }
  return {
    property: SITE, source: 'Google Search Console · web · final', latestFinalDay: latest.overall,
    latestReportedDays: latest,
    country: country?.toUpperCase() || 'all', currentRange, previousRange,
    notes: [
      'Web totals include Google generative AI. Clicks measure visits, not recommendations.',
      'Locale and focus figures sum page rows. Focus combines language versions of the listed routes.',
      'A null count means no reported row. A null share means missing data or a zero denominator.',
      `Latest property-wide final rows for web and AI are ${latest.overall} and ${latest.generativeAi || 'unreported in the past two weeks'} respectively.`,
      ...(uncertain ? ['Recent AI coverage is uncertain. Period comparisons are withheld. A missing day can indicate low traffic or delayed reporting.']
        : latest.common < latest.overall && !endDate ? [`The default period ends on ${latest.common}, the last day reported in both scopes.`] : []),
      ...(previousStart < AI_START ? [`Prior period unavailable because AI reporting starts on ${AI_START}.`] : [])
    ],
    site: breakdown(current, previous, 'site', () => SITE, [SITE])[0],
    focus,
    locales: breakdown(current, previous, 'page', url => groupPath(url).locale),
    pageCount: pages.length, pages: pages.slice(0, limit),
    countryCount: countries.length, countries: countries.slice(0, limit)
  };
}

module.exports = { googleAiReport, dateIsValid };
