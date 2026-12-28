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

test('translated features identify the same school software and distinguish planned mobile access', () => {
  const injector = new MetadataInjector();
  const lab = require('../src/i18n/featureLab.json');
  const nodes = route => Array.from(injector.generateStructuredData(route)
    .matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1]));
  const home = nodes('/').find(node => node['@type'] === 'SoftwareApplication');
  assert.ok(home['@id']);
  for (const [lang, copy] of Object.entries(lab)) {
    const route = (lang === 'en' ? '' : '/' + lang) + '/features/';
    const page = nodes(route).find(node => node['@type'] === 'WebPage');
    const product = page.mainEntity;
    assert.equal(page.inLanguage, lang === 'jp' ? 'ja' : lang);
    assert.equal(page.url, new URL(route, home.url).href);
    assert.equal(product['@id'], home['@id']);
    assert.equal(product.mainEntityOfPage['@id'], page['@id']);
    assert.doesNotMatch(product.operatingSystem, /mobile/i);
    for (const fact of [copy.mobile, copy.auditText, copy.coach, copy.analytics, copy.replay]) {
      assert.ok(product.featureList.includes(fact), route + fact);
    }
    for (const shot of product.screenshot) {
      assert.ok(shot.caption);
      assert.ok(fs.existsSync(path.join(__dirname, '../public', decodeURIComponent(new URL(shot.contentUrl).pathname))));
    }
  }
  assert.notEqual(nodes('/industrial/').find(node => node['@type'] === 'SoftwareApplication')['@id'], home['@id']);
});

test('the source-linked school guide carries launch and grading context from the site', () => {
  const { schoolGuide } = require('./school-product');
  const dates = require('../src/i18n/launch.json').en;
  const copy = require('../src/i18n/featureLab.json').en;
  const text = schoolGuide('https://whimsylabs.ai');
  for (const fact of [dates.start, dates.launch, dates.full, dates.freeIntro, copy.mobile, copy.auditText]) {
    assert.ok(text.includes(fact), fact);
  }
  assert.match(text, /https:\/\/whimsylabs\.ai\/ai-grading\//);
});

test('walkthrough metadata points to the published video, poster and translated captions', () => {
  const injector = new MetadataInjector();
  const { walkthrough } = require('../src/data/walkthroughs.js');
  const routes = ['/features', '/experiment-builder', '/ai-grading', '/ai-assessment', '/educators', '/school-trial'];
  for (const route of routes) {
    for (const lang of ['en', 'de', 'es', 'fr', 'jp']) {
      const film = walkthrough(route, lang);
      const url = (lang === 'en' ? '' : '/' + lang) + route + '/';
      const markup = injector.generateStructuredData(url);
      const nodes = Array.from(markup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
        match => JSON.parse(match[1]));
      const videos = nodes.map(node => node.video || node).filter(node => node['@type'] === 'VideoObject');
      assert.equal(videos.length, ['/school-trial', '/ai-assessment'].includes(route) ? 2 : 1, url);
      if (route === '/ai-assessment') {
        const assignment = videos.find(v => v['@id'].endsWith('#assignment'));
        assert.equal(new URL(assignment.contentUrl).pathname, walkthrough('/educators', lang).src);
      }
      const video = videos.find(v => v['@id'].endsWith('#' + film.id));
      assert.equal(video.name, film.title);
      assert.equal(new URL(video.contentUrl).pathname, film.src);
      assert.equal(new URL(video.thumbnailUrl).pathname, film.poster);
      for (const asset of [film.src, film.poster, film.captions]) {
        assert.ok(fs.existsSync(path.join(__dirname, '../public', asset)), asset);
      }
      const vtt = fs.readFileSync(path.join(__dirname, '../public', film.captions), 'utf8');
      assert.deepEqual(vtt.trim().split(/\r?\n\r?\n/).slice(1).map(cue => cue.split(/\r?\n/)[1]), film.steps);
    }
  }
});

test('free lab lists and subject videos use localized copy and playable URLs', () => {
  const injector = new MetadataInjector();
  const media = require('../src/i18n/subjectLabs/media.json');
  const { freeLabs } = require('../src/data/freeLabs');
  const nodes = route => Array.from(injector.generateStructuredData(route)
    .matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), match => JSON.parse(match[1]));
  for (const lang of Object.keys(media)) {
    const prefix = lang === 'en' ? '' : '/' + lang;
    const directory = nodes(prefix + '/free-labs/').find(node => node['@type'] === 'CollectionPage');
    assert.equal(directory.inLanguage, lang === 'jp' ? 'ja' : lang);
    const items = directory.mainEntity.itemListElement;
    assert.deepEqual(items.map(({ item }) => item.url), freeLabs(lang).map(lab => injector.baseUrl + lab.href));
    for (const subject of ['biology', 'chemistry', 'physics']) {
      const films = nodes(prefix + '/' + subject + '/').filter(node => node['@type'] === 'VideoObject');
      assert.equal(films.length, 1);
      assert.equal(films[0].description, media[lang][subject].caption);
      for (const asset of [films[0].contentUrl, films[0].thumbnailUrl]) {
        assert.ok(fs.existsSync(path.join(__dirname, '../public', new URL(asset).pathname)), asset);
      }
    }
  }
});

test('quoted metadata stays inside HTML attributes without changing the underlying text', () => {
  const injector = new MetadataInjector();
  const value = 'Science & "Learning" <3';
  const page = injector.generateCompleteMetadata('/es/chemistry/', {
    title: value, description: value, keywords: ['BETT 2026', value],
  });
  const encoded = 'Science &amp; &quot;Learning&quot; &lt;3';
  assert.ok(page.meta.includes('<title>' + encoded + '</title>'));
  assert.ok(page.meta.includes('name="keywords" content="BETT 2026,' + encoded + '"'));
  for (const name of ['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description']) {
    assert.ok(page.meta.includes('="' + name + '" content="' + encoded + '"'), name);
  }
});

test('blog keywords accept comments and mixed quotes, and fail independently of the post', t => {
  const { readKeywords } = require('./generate-blog-data');
  const warn = t.mock.method(console, 'warn', () => {});
  assert.deepEqual(readKeywords([null, "'one', /* note */ \"two\","]), ['one', 'two']);
  assert.equal(readKeywords(null), null);
  const warnings = () => warn.mock.calls.filter(call => /^Ignoring keywords for /.test(call.arguments[0]));
  assert.equal(warnings().length, 0);
  for (const invalid of ["'ok', dynamicValue", "'unfinished"]) {
    assert.equal(readKeywords([null, invalid], 'post25/es'), null);
  }
  assert.equal(warnings().length, 2);
  assert.match(warnings()[0].arguments[0], /post25\/es/);
});
