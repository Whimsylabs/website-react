// Run after npm run build-static. No server, browser or Unity project needed.
const fs = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const assert = require('node:assert/strict');
const { parse } = require('parse5');
const titration = require('../src/i18n/titrationStudio.json');
const microscopy = require('../src/i18n/microscopyStudio.json');
const circuits = require('../src/i18n/circuitsStudio.json');
const students = require('../src/i18n/students.json');
const speech = require('./exclude-tts');
const root = path.join(__dirname, '..', 'build');
const read = file => fs.readFileSync(path.join(root, file));
const size = file => read(file).length;

const manifest = JSON.parse(read('asset-manifest.json'));
const js = Object.values(manifest.files).filter(file => file.endsWith('.js'));
const renderer = js.find(file => read(file).includes('WebGLRenderer'));
const activities = { microscopy: 'biology/', titration: 'chemistry/', circuits: 'physics/' };
const three = [renderer, ...Object.keys(activities).map(id => manifest.files[id + '.js']), manifest.files['lab-objects.js']];
for (const file of three) {
  assert(file, 'Expected separate WebGL renderer, homepage and activity chunks');
  assert(!manifest.entrypoints.includes(file.replace(/^\//, '')), '3D in startup bundle');
}
for (const language of Object.keys(students)) {
  const prefix = language === 'en' ? '/' : '/' + language + '/';
  const home = read(prefix + 'index.html').toString();
  for (const file of three) assert(!home.includes(file), '3D asset preloaded by homepage');
  for (const [id, subject] of Object.entries(activities)) checkActivity(language, prefix, home, id, subject);
}

function checkActivity(language, prefix, home, id, subject) {
  const words = { ...titration[language], ...({ titration, microscopy, circuits }[id][language]) };
  const route = prefix + 'students/' + id + '/';
  assert(home.includes('href="' + route + '"'), 'Homepage missing ' + route);
  const html = read(route + 'index.html').toString();
  for (const unwanted of [...three, 'bench.webp', 'onion-mid.webp', 'potato-mid.webp', 'tour.mp4', '/audio/', 'practice-2d', 'custom.jpg', 'grading%20dashboard3.jpg']) {
    assert(!html.includes(unwanted), route + ' contains ' + unwanted);
  }
  const elements = [];
  function visit(node) {
    if (node.tagName) {
      const attributes = Object.fromEntries(node.attrs.map(a => [a.name, a.value]));
      elements.push({ tag: node.tagName, ...attributes, text: node.childNodes[0]?.value });
    }
    node.childNodes?.forEach(visit);
  }
  visit(parse(html));
  const links = elements.filter(e => e.tag === 'a').map(e => e.href);
  const ids = elements.map(e => e.id);
  for (const key of ['mini-lab', 'teacher-notes', 'teacher-note', 'full-lab']) {
    assert(ids.includes(key), route + ' missing ' + key);
  }
  assert(links.includes(prefix + 'school-trial/?from=students') && links.includes('#teacher-note'));
  assert(ids.indexOf('full-lab') < ids.indexOf('mini-lab'));
  assert(links.includes('#mini-lab') && links.includes('#full-lab'));
  for (const path of ['features/', 'experiment-builder/', 'practical-skills-assessment/', subject]) {
    assert(links.includes(prefix + path) && fs.existsSync(root + prefix + path + 'index.html'), route + ' missing ' + path);
  }
  assert(elements.some(e => e.tag === 'textarea' && e.text.split('\n').includes('https://whimsylabs.ai' + route)));
  assert(elements.some(e => e.tag === 'h1' && e.text === words.headline));
  assert(elements.some(e => e.tag === 'h2' && e.text === words.title));
  assert(elements.some(e => e.tag === 'p' && e.text === students[language].challenges[id].task));
  const resource = elements.filter(e => e.type === 'application/ld+json').flatMap(e => JSON.parse(e.text))
    .find(schema => schema['@type'] === 'LearningResource');
  assert(resource && html.includes(words.enable));
  assert.deepEqual(resource.hasPart.map(part => part.name), [words.full, words.tag]);
  assert.equal(resource.teaches, students[language].challenges[id].teaser);
  assert(elements.some(e => e.rel === 'canonical' && e.href === 'https://whimsylabs.ai' + route));
}
speech({ rm(files) {
  for (const file of files) assert(!fs.existsSync(path.join(root, file)), 'Unexpected speech asset ' + file);
  console.log('Checked generated narration exclusions', files.length);
} });
for (const id of Object.keys(activities)) {
  const media = 'labs/' + id + '/';
  const assets = fs.readdirSync(path.join(root, media)).sort();
  const layers = id === 'microscopy' ? ['onion', 'potato'].flatMap(s =>
    ['bot', 'mid', 'top'].map(z => s + '-' + z + '.webp')) : [];
  const tour = id === 'circuits' ? 'labs/titration/' : media;
  const videos = tour === media ? ['tour.mp4', 'tour.webp'] : [];
  assert.deepEqual(assets, ['bench.webp', 'preview.webp', ...videos, ...layers].sort());
  assert(assets.every(asset => size(media + asset) > 0), 'Empty lab media');
  console.log(id, { preview: size(media + 'preview.webp'), tour: size(tour + 'tour.mp4'),
    bench: size(media + 'bench.webp'), slides: layers.reduce((n, file) => n + size(media + file), 0) });
}
console.log('Named JS chunks (gzip bytes)', three.map(file => gzipSync(read(file)).length));
console.log('Verified all sandbox overviews, challenges and school links in', Object.keys(students).length, 'languages.');
