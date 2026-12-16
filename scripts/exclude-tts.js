// CRA copies public/ wholesale. Keep the generated speech masters there, but
// omit their published copies. Recordings and effects outside this list stay.
const fs = require('node:fs');
const path = require('node:path');

function narrationFiles() {
  const files = new Set();
  for (const folder of ['', 'blog/', 'faq/', 'landing/']) {
    const name = 'audio/' + folder + 'manifest.json';
    const file = path.join(__dirname, '..', 'public', name);
    if (!fs.existsSync(file)) continue;
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!manifest.generated || !manifest.voices) continue;
    files.add(name);
    const { pages, posts, questions, sections, voices } = manifest;
    for (const item of Object.values(pages || posts || questions || sections)) {
      for (const [language, url] of Object.entries(item.audio || item)) {
        if (!voices[language] || typeof url !== 'string') continue;
        if (!/^\/audio\/(?:blog\/|faq\/|landing\/)?[a-z]{2}\/[\w-]+\.mp3$/.test(url) ||
            !url.startsWith('/audio/' + folder + language + '/')) {
          throw new Error('Unexpected generated speech path in ' + name);
        }
        files.add(url.slice(1));
      }
    }
  }
  // The partial blog regeneration started at post 11 (Spanish). Its manifest
  // omits the 51 earlier synthetic readings which are still in public/audio.
  for (const lang of ['en', 'es', 'fr', 'de', 'jp']) {
    for (let n = 1; n <= (lang === 'en' ? 11 : 10); n++) {
      files.add('audio/blog/' + lang + '/post' + n + '.mp3');
    }
  }
  return Array.from(files);
}

// Manual gh-pages deployments use --add, so explicitly retire those same
// paths in gh-pages' temporary checkout. CI already replaces the whole site.
module.exports = git => git.rm(narrationFiles());

module.exports.excludeNarration = function excludeNarration() {
  const root = path.resolve(__dirname, '..', 'build');
  let bytes = 0;
  for (const name of narrationFiles()) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    if (fs.realpathSync(file) !== file) throw new Error('Unexpected linked file in build ' + name);
    bytes += fs.statSync(file).size;
    fs.unlinkSync(file);
  }
  console.log('Excluded generated speech from build (' + bytes + ' bytes)');
};
