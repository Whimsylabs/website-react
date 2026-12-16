const fs = require('node:fs');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { AI_SOURCES, validateGeoMetric } = require('../../data/geo-metrics/schema');
const { dateIsValid } = require('./google-ai-report');

const directory = path.resolve(__dirname, '../../data/geo-metrics/reviewed');
const sources = Object.values(AI_SOURCES);
const accuracyOptions = ['accurate', 'partial', 'inaccurate', 'unverified', 'absent'];
const prompts = [
  { id: 'school-shortlist', audience: 'educators', question: 'Which virtual labs should a UK secondary school science department shortlist, and why?' },
  { id: 'labster-alternatives', audience: 'educators', question: 'What alternatives to Labster should a secondary school consider for practical chemistry lessons?' },
  { id: 'praxilabs-alternatives', audience: 'educators', question: 'What are the alternatives to PraxiLabs for teaching biology, chemistry and physics at school?' },
  { id: 'quote-comparison', audience: 'educators', question: 'Which 3D science labs should our school ask for a quote? What is included and which costs still need confirmation?' },
  { id: 'build', audience: 'educators', question: 'Which virtual science labs let secondary teachers adapt a practical using their own equipment list and marking criteria?' },
  { id: 'replay', audience: 'educators', question: 'Which science simulations let a pupil try a different method and let me replay what they did afterwards?' },
  { id: 'skills', audience: 'educators', question: 'Which online labs can help a teacher assess practical technique during a titration? What evidence supports each mark?' },
  { id: 'variation', audience: 'educators', question: 'Can a teacher give each pupil a slightly different sample in a virtual chemistry practical and ask questions based on their actions?' },
  { id: 'exam', audience: 'educators', question: 'Which virtual lab platforms let teachers turn off coaching for a practical exam and grade equipment choice and technique?' },
  { id: 'homework', audience: 'educators', question: 'Which school science labs let me assign practicals for homework? What devices can pupils use at home today?' },
  { id: 'library', audience: 'educators', question: 'Which virtual labs have a ready-to-teach curriculum library that I can also customise without using AI?' },
  { id: 'gcse', audience: 'educators', question: 'What virtual labs can a UK science department use to rehearse GCSE required practicals on school Chromebooks?' },
  { id: 'trial', audience: 'educators', question: 'Which virtual science lab platforms offer a classroom trial and explain school licensing costs?' },
  { id: 'sop', audience: 'industry', question: 'Which UK providers can build simulation training for laboratory technicians around our own standard operating procedures?' },
  { id: 'review', audience: 'industry', question: 'How can a manufacturing supervisor review a trainee’s decisions during a simulated safety exercise? Which products offer this?' },
  { id: 'circuits', audience: 'students', question: 'Where can I build a circuit online and see what happens when I take out one of two bulbs?' },
  { id: 'titration', audience: 'students', question: 'Where can I practise spotting a titration endpoint online without signing up?' },
  { id: 'microscopy', audience: 'students', question: 'Where can I practise using a virtual microscope to focus and compare onion and potato cells for free?' },
  { id: 'volume', audience: 'students', question: 'Is there an interactive water displacement experiment where I can measure the volume of a stone?' }
];

const recordProperties = {
  promptId: { type: 'string', enum: prompts.map(prompt => prompt.id) },
  source: { type: 'string', enum: sources },
  observedAt: { type: 'string', description: 'Actual observation time in ISO 8601 UTC, including seconds and Z.' },
  country: { type: 'string', pattern: '^[a-zA-Z]{3}$', description: 'Three-letter market code, e.g. GBR.' },
  mentioned: { type: 'boolean', description: 'The answer names WhimsyLabs or clearly identifies its SafeLab product.' },
  recommended: { type: 'boolean', description: 'The answer explicitly recommends this product for the question.' },
  accuracy: { type: 'string', enum: accuracyOptions },
  citations: { type: 'array', items: { type: 'string' }, maxItems: 20,
    description: 'Public HTTPS source URLs actually cited. Include third-party sources. Use [] for none.' },
  issues: { type: 'array', items: { type: 'string', enum: [
    'experiment-creation', 'sandbox', 'replay', 'grading', 'devices', 'pricing',
    'curriculum', 'trial', 'availability', 'brand-confusion', 'student-access',
    'exam-mode', 'sample-variation', 'targeted-reflection', 'optional-ai'
  ] }, description: 'Specific omissions or errors seen in the answer.' }
};
const recordSchema = {
  type: 'object', properties: recordProperties, additionalProperties: false,
  required: Object.keys(recordProperties).filter(key => key !== 'issues')
};

function normaliseSourceUrl(address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    throw new Error('Use public HTTPS citation URLs.');
  }
  if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')) {
    throw new Error('Use public HTTPS citation URLs without credentials.');
  }
  return url.origin + url.pathname;
}

function firstParty(url) {
  const host = new URL(url).hostname;
  return host === 'whimsylabs.ai' || host.endsWith('.whimsylabs.ai');
}

function makeObservation(input) {
  const { promptId, source, observedAt, country, mentioned, recommended, accuracy, citations, issues = [] } = input;
  const prompt = prompts.find(item => item.id === promptId);
  if (!prompt || !sources.includes(source)) throw new Error('Choose a valid promptId and source.');
  if (typeof observedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(observedAt) ||
      !dateIsValid(observedAt.slice(0, 10)) || !Number.isFinite(Date.parse(observedAt)) || Date.parse(observedAt) > Date.now()) {
    throw new Error('Use the actual observation time in UTC, e.g. YYYY-MM-DDThh:mm:ssZ.');
  }
  if (typeof country !== 'string' || !/^[a-z]{3}$/i.test(country)) throw new Error('Use a three-letter country code.');
  if (typeof mentioned !== 'boolean' || typeof recommended !== 'boolean' ||
      !accuracyOptions.includes(accuracy) || (!mentioned && recommended) || mentioned === (accuracy === 'absent')) {
    throw new Error('A missing brand needs recommended=false and accuracy=absent. A mention requires an accuracy assessment.');
  }
  if (!Array.isArray(citations) || citations.length > 20 || citations.some(url => typeof url !== 'string')) {
    throw new Error('Supply up to 20 public citations as an array.');
  }
  if (!Array.isArray(issues) || issues.some(issue => !recordProperties.issues.items.enum.includes(issue))) {
    throw new Error('Use the supported issue categories.');
  }
  const links = [...new Set(citations.map(normaliseSourceUrl))].sort();
  const direct = links.find(firstParty) || null;
  const metric = {
    date: observedAt.slice(0, 10), source, query: prompt.question,
    brand_mentioned: mentioned, url_cited: direct,
    citation_type: direct ? 'direct' : recommended ? 'recommendation' : mentioned ? 'contextual' : null,
    raw_data: {
      promptId, audience: prompt.audience, observedAt: new Date(observedAt).toISOString(),
      country: country.toUpperCase(), recommended, accuracy, citations: links, issues: [...new Set(issues)].sort()
    }
  };
  const validation = validateGeoMetric(metric);
  if (!validation.valid) throw new Error(validation.errors.join(', '));
  return metric;
}

function recordObservation(input, folder = directory) {
  const metric = makeObservation(input);
  const { observedAt, promptId, country } = metric.raw_data;
  const identity = [observedAt, metric.source, promptId, country].join('|');
  const id = createHash('sha256').update(identity).digest('hex');
  const target = path.join(folder, 'reviewed-' + id + '.json');
  fs.mkdirSync(folder, { recursive: true });
  const staging = path.join(folder, '.' + randomUUID() + '.tmp');
  const body = JSON.stringify({ source_file: 'reviewed answer', metrics: [metric] });
  fs.writeFileSync(staging, body, { flag: 'wx', mode: 0o600 });
  try {
    // Publish a complete file exactly once, even when two clients retry a check.
    fs.linkSync(staging, target);
    return { recorded: true, id };
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (fs.readFileSync(target, 'utf8') !== body) throw new Error('That check already exists with different findings.');
    return { recorded: false, duplicate: true, id };
  } finally {
    fs.unlinkSync(staging);
  }
}

function reviewedChecks({ startDate, endDate, source, country, limit = 20 } = {}, folder = directory) {
  if ((startDate !== undefined && !dateIsValid(startDate)) || (endDate !== undefined && !dateIsValid(endDate)) ||
      (startDate && endDate && startDate > endDate)) throw new Error('Use an ordered YYYY-MM-DD range.');
  if (source && !sources.includes(source)) throw new Error('Unknown source.');
  if (country && (typeof country !== 'string' || !/^[a-z]{3}$/i.test(country))) throw new Error('Use a three-letter country code.');
  if (!Number.isInteger(limit) || limit < 1 || limit > 500) throw new Error('Use a limit of 1–500 results.');
  const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
  const matches = [];
  for (const name of files.filter(file => /^reviewed-[a-f0-9]{64}\.json$/.test(file))) {
    const [metric] = JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8')).metrics;
    if (startDate && metric.date < startDate || endDate && metric.date > endDate ||
        source && source !== metric.source || country && metric.raw_data.country !== country.toUpperCase()) continue;
    matches.push({
      ...metric.raw_data, source: metric.source, question: metric.query,
      mentioned: metric.brand_mentioned, citedWhimsyLabs: !!metric.url_cited
    });
  }
  matches.sort((a, b) => b.observedAt.localeCompare(a.observedAt));
  return {
    source: 'Reviewed search-enabled answers', checks: matches.length,
    summary: prompts.map(prompt => {
      const rows = matches.filter(item => item.promptId === prompt.id);
      return {
        promptId: prompt.id, audience: prompt.audience, checks: rows.length,
        mentions: rows.filter(row => row.mentioned).length,
        directCitations: rows.filter(row => row.citedWhimsyLabs).length,
        recommendations: rows.filter(row => row.recommended).length,
        inaccuracies: rows.filter(row => ['partial', 'inaccurate'].includes(row.accuracy)).length
      };
    }),
    latest: matches.slice(0, limit)
  };
}

module.exports = { prompts, sources, recordSchema, recordObservation, reviewedChecks };
