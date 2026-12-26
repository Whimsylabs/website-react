/**
 * Validate Review Schema in Build Output
 *
 * Guards against self-serving Review markup. Testimonials about WhimsyLabs
 * published on whimsylabs.ai are "self-serving reviews" under Google's review
 * snippet policy: they are not eligible for star ratings and can trigger a
 * structured-data manual action. Awards live on the Organization and
 * SoftwareApplication schemas instead. This check fails the build if any
 * Review or AggregateRating about our own product reappears on a home page.
 */

const fs = require('fs');
const path = require('path');

const BUILD_DIR = path.join(__dirname, '../build');

const HOME_PAGES = [
  '/index.html',
  '/es/index.html',
  '/fr/index.html',
  '/de/index.html',
  '/jp/index.html'
];

function extractSchemas(html) {
  const schemas = [];
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      schemas.push(JSON.parse(match[1]));
    } catch (e) {
      // Invalid JSON is reported by validate-all-schemas
    }
  }
  return schemas;
}

function findSelfServing(node, found = []) {
  if (!node || typeof node !== 'object') return found;
  if (Array.isArray(node)) {
    node.forEach(n => findSelfServing(n, found));
    return found;
  }
  if (node['@type'] === 'Review' || node['@type'] === 'AggregateRating' || node.aggregateRating || node.review) {
    found.push(node['@type'] || 'nested review/aggregateRating');
  }
  Object.values(node).forEach(v => findSelfServing(v, found));
  return found;
}

function validateReviews() {
  console.log('\n⭐ Validating Review Schema (no self-serving reviews)...\n');

  let failed = 0;
  let missing = 0;

  for (const page of HOME_PAGES) {
    const filePath = path.join(BUILD_DIR, page);
    if (!fs.existsSync(filePath)) {
      console.log(`❌ ${page}\n   File not found`);
      missing++;
      continue;
    }
    const hits = findSelfServing(extractSchemas(fs.readFileSync(filePath, 'utf8')));
    if (hits.length > 0) {
      console.log(`❌ ${page}\n   Found self-serving review markup: ${hits.join(', ')}`);
      failed++;
    } else {
      console.log(`✅ ${page}`);
    }
  }

  console.log(`\n📊 Summary: ${HOME_PAGES.length - failed - missing}/${HOME_PAGES.length} passed`);

  if (failed > 0 || missing > 0) {
    console.log('\n❌ Review schema validation FAILED!\n');
    process.exit(1);
  }

  console.log('\n✅ Review schema validation passed!\n');
}

validateReviews();
