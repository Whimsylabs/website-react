const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { parse } = require('parse5');

const omitTags = new Set(['script', 'style', 'noscript', 'template', 'form', 'footer', 'svg']);
const omitClasses = new Set(['skip-link', 'site-header', 'ind-header', 'page-reader', 'breadcrumb', 'post-share']);
const blocks = new Set(['article', 'section', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'li', 'br',
  'dt', 'dd', 'td', 'th', 'blockquote', 'figure', 'figcaption', 'summary', 'details']);

function hasClass(node, test) {
  const classes = node.attrs?.find(attr => attr.name === 'class')?.value;
  return classes?.split(/\s+/).some(test);
}

function find(node, test) {
  if (test(node)) return node;
  for (const child of node.childNodes || []) {
    const result = find(child, test);
    if (result) return result;
  }
}

function visibleText(node) {
  if (node.nodeName === '#text') return node.value;
  if (omitTags.has(node.tagName) || hasClass(node, name => omitClasses.has(name))) return '';
  if (node.attrs?.some(attr => attr.name === 'hidden' || (attr.name === 'aria-hidden' && attr.value === 'true'))) return '';
  const text = (node.childNodes || []).map(visibleText).join('');
  return blocks.has(node.tagName) ? ' ' + text + ' ' : text;
}

// Parse nested React markup so a closing div in an article cannot truncate it.
// WhimsyLabs also uses articles for individual cards on non-blog pages.
function extractPageText(html, route) {
  const doc = parse(html);
  const main = find(doc, node => node.tagName === 'main');
  if (!main) throw new Error('Missing main content on ' + route);
  const content = route.startsWith('/blog/')
    ? find(main, node => hasClass(node, name => name === 'post-content')) || find(main, node => node.tagName === 'article')
    : main;
  const text = content && visibleText(content).replace(/\s+/g, ' ').trim();
  if (!text) throw new Error('Missing readable content on ' + route);
  return text;
}

function git(args) {
  return execFileSync('git', args, {
    cwd: path.resolve(__dirname, '..'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    maxBuffer: 32 * 1024 * 1024
  }).trim();
}

// Read the history once per build. A shallow checkout makes untouched files
// appear to have changed in the oldest checkout commit, so omit uncertain dates.
function readSourceDates(run = git) {
  const changes = new Map();
  try {
    if (run(['rev-parse', '--is-shallow-repository']) !== 'false') return changes;
    const log = run(['log', '--format=%cs', '--name-only', '--no-renames', '--',
      'src/Components', 'src/i18n', 'src/data']);
    let date;
    for (const line of log.split(/\r?\n/)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line;
      else if (date && line.startsWith('src/') && !changes.has(line)) changes.set(line, date);
    }
  } catch {
    console.warn('Sitemap dates omitted because the repository history is unavailable.');
  }
  return changes;
}

function lastmodTag(changes, files) {
  const date = files.map(file => changes.get(file)).filter(Boolean).sort().pop();
  return date ? '\n        <lastmod>' + date + '</lastmod>' : '';
}

function pageFiles(route, language, component, schoolRoutes) {
  const locale = language === 'jp' ? 'ja' : language;
  if (Object.values(require('../src/data/curriculum').routes).includes(route)) {
    return ['src/Components/Curriculum.js', 'src/data/curriculum.js', 'src/i18n/curriculum/' + language + '.json',
      'src/Components/SchoolGuidePage.js', 'src/i18n/schoolGuides/metadata.json',
      'src/i18n/schoolGuides/' + language + '.json', 'src/i18n/subjectLabs/media.json'];
  }
  if (route === '/virtual-microscope') {
    return ['src/Components/VirtualMicroscope.js', 'src/i18n/virtualMicroscope.json',
      'src/Components/miniLabs/SlideViewer.js', 'src/Components/miniLabs/microscopeModel.js',
      'src/i18n/microscopyStudio.json', 'src/i18n/subjectLabs/media.json'];
  }
  if (route === '/chemistry-simulator') {
    return ['src/Components/ChemistrySimulator.js', 'src/i18n/chemistrySimulator.json',
      'src/Components/miniLabs/titrationCurve.js', 'src/i18n/titrationStudio.json', 'src/i18n/subjectLabs/media.json'];
  }
  if (route === '/physics-simulator' || route === '/students/virtual-kidney-dissection') {
    return ['src/Components/SimulatorPages.js', 'src/i18n/simulators.json', 'src/i18n/kidney.json',
      'src/Components/miniLabs/Kidney.js', 'src/Components/miniLabs/LampPreview.js'];
  }
  if (route === '/free-labs' || route === '/free-virtual-labs') {
    return ['src/Components/LessonPlanner.js', 'src/i18n/lessonPlans.json',
      'src/Components/LaunchPages.js', 'src/i18n/schoolGuides/metadata.json',
      'src/Components/FreeLabDirectory.js', 'src/data/freeLabs.js', 'src/i18n/freeLabs.json',
      'src/i18n/students.json', 'src/i18n/kidney.json'];
  }
  if (require('../src/data/audiences').audienceFor(route)) {
    return ['src/Components/AudiencePage.js', 'src/Components/AudienceParts.js', 'src/Components/AudiencePrimary.js',
      'src/Components/AudienceSecondary.js', 'src/Components/AudienceUniversity.js', 'src/data/audiences.js',
      'src/i18n/audiences/metadata.json', 'src/i18n/audiences/' + language + '.json'];
  }
  if (route === '/students' || route.startsWith('/students/')) {
    return ['src/Components/StudentsPage.js', 'src/i18n/students.json'];
  }
  const clip = require('../src/data/walkthroughs.js').walkthrough(route, language);
  const media = clip ? [
    'src/Components/Walkthrough.js', 'src/data/walkthroughs.js', 'src/i18n/builderVideo.json',
    'public' + clip.src, 'public' + clip.captions, 'public' + clip.poster
  ] : [];
  if (route === '/ai-grading') media.push('src/i18n/reviewVideo.json', 'src/i18n/assessmentReview.json');
  if (schoolRoutes[route]) {
    return [...media, 'src/Components/SchoolPlans.js', 'src/i18n/schoolPlans.json', 'src/data/schoolPlans.js', 'src/i18n/students.json', 'src/Components/SchoolGuidePage.js', 'src/Components/LaunchPages.js',
      'src/i18n/launch.json', 'src/i18n/grading.json', 'src/i18n/builder.json', 'src/i18n/schoolGuides/metadata.json',
      'src/i18n/schoolGuides/' + language + '.json'];
  }
  if (!component) return [];
  const files = [...media, 'src/Components/' + (component === 'Features' ? 'FeaturesPage' : component) + '.js'];
  if (['/biology', '/chemistry', '/physics'].includes(route)) {
    files.push('src/Components/miniLabs/SubjectMedia.js', 'src/data/subjectFilms.js', 'src/i18n/subjectLabs/media.json');
  }
  if (route === '/') files.push('src/i18n/home/' + locale + '.js', 'src/Components/HomePractical.js',
    'src/i18n/homeActivities.json', 'src/Components/Curriculum.js', 'src/i18n/curriculum/' + language + '.json',
    'src/Components/LaunchPages.js', 'src/i18n/launch.json', 'src/i18n/students.json', 'src/i18n/virtualMicroscope.json');
  if (route === '/ai-assessment') files.push('src/Components/AssessmentDemo.js',
    'src/i18n/assessmentReview.json', 'src/i18n/assessmentModes.json', 'src/i18n/lessonExamples.json',
    'src/i18n/grading.json', 'src/i18n/reviewVideo.json', 'src/i18n/assignVideo.json', 'src/i18n/translations.js');
  if (route === '/features') files.push('src/i18n/featureTour.json', 'src/i18n/featureLab.json',
    'src/Components/FeatureTrial.js', 'src/Components/FeatureAccess.js', 'src/Components/FeatureEvidence.js', 'src/Components/FeatureBench.js');
  if (route === '/educators') files.push('src/i18n/educators.json', 'src/i18n/students.json');
  if (route === '/faq' || route.startsWith('/grants')) files.push('src/i18n/guideTools.json');
  if (route === '/faq') files.push('src/Components/FAQ.js', 'src/data/faqData.js');
  if (route === '/faq' || route === '/contact') files.push('src/i18n' + route + '/' + locale + '.js');
  if (route.startsWith('/grants')) files.push('src/data/grantMetadata.js');
  if (route === '/blog') files.push('src/i18n/blogPostSlugs.json');
  return files;
}

module.exports = { extractPageText, readSourceDates, lastmodTag, pageFiles };
