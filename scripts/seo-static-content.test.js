const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { extractPageText, readSourceDates, lastmodTag, pageFiles } = require('./seo-static-content');
const { routes } = require('./seo-social-image');
const MetadataInjector = require('./metadata-injector');

test('full text preserves nested content and removes site chrome', () => {
  const html = '<main><a class="skip-link">Skip</a><header class="site-header">Nav</header>' +
    '<section><article>Intro</article><article>Detail</article></section>' +
    '<div class="post-content"><div>Read <a href="/">this</a>.</div><p>A &amp; B</p></div>' +
    '<form>Private fields</form><footer>Other links</footer></main>';
  assert.equal(extractPageText(html, '/blog/sample/'), 'Read this. A & B');
  assert.equal(extractPageText(html, '/'), 'Intro Detail Read this. A & B');
  assert.throws(() => extractPageText('<main></main>', '/'), /Missing readable/);
});

test('lastmod uses source changes and omits dates from unknown or shallow history', () => {
  const files = pageFiles('/school-trial', 'fr', 'SchoolTrialPage', { '/school-trial': true });
  const history = '2026-07-08\nsrc/i18n/schoolGuides/fr.json\n2026-06-01\nsrc/Components/SchoolGuidePage.js';
  const dates = readSourceDates(args => args[0] === 'rev-parse' ? 'false' : history);
  assert.match(lastmodTag(dates, files), /2026-07-08/);
  assert.equal(lastmodTag(dates, ['unknown']), '');
  assert.equal(lastmodTag(readSourceDates(() => 'true'), files), '');
});

test('homepages describe the software without course promises or unverified awards', () => {
  const injector = new MetadataInjector();
  for (const prefix of ['', '/fr', '/es', '/de', '/jp']) {
    const schema = injector.generateStructuredData(prefix + '/');
    assert.match(schema, /SoftwareApplication/);
    assert.doesNotMatch(schema, /"Course"|educationalCredentialAwarded|Best of BETT 2026/);
  }
});

test('school, student and pilot share cards resolve to public screenshots in both networks', () => {
  const injector = new MetadataInjector();
  for (const route of Object.keys(routes)) {
    for (const prefix of route === '/industrial' ? [''] : ['', '/fr', '/es', '/de', '/jp']) {
      const page = prefix + route + '/';
      const image = injector.resolveOgImage(page);
      const asset = path.join(__dirname, '../public', decodeURIComponent(new URL(image.url).pathname));
      assert.ok(fs.existsSync(asset), asset);
      assert.ok(image.width > 600 && image.height > 300 && image.alt);
      assert.ok(injector.generateOpenGraphTags(page).includes(image.url));
      assert.ok(injector.generateTwitterCardTags(page).includes(image.url));
      assert.notEqual(injector.getDefaultMetadata(page).title, injector.getDefaultMetadata(prefix + '/').title);
    }
  }
});
