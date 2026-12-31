// Native screenshot dimensions. Reuse the guide's translated alt text for its
// own shot. The pilot and web activities use representative WhimsyLabs images.
const assets = {
  editor: ['custom.jpg', 1509, 1204, 'experiment-builder'],
  replay: ['grading%20dashboard3.jpg', 881, 847, 'practical-skills-assessment'],
  sandbox: ['Sandbox.jpg', 1742, 992, 'gcse-required-practicals'],
  titration: ['whimsycat-observing.jpg', 829, 469, 'school-trial'],
  workbench: ['testLab.png', 854, 479],
  challenges: ['Challenges.jpg', 1133, 618]
};
const routes = {
  '/experiment-builder': 'editor',
  '/practical-skills-assessment': 'replay',
  '/ai-assessment': 'replay',
  '/ai-grading': 'replay',
  '/educators': 'editor',
  '/free-virtual-labs': 'challenges',
  '/gcse-required-practicals': 'sandbox',
  '/school-pricing': 'sandbox',
  '/school-trial': 'titration',
  '/choose-virtual-lab': 'titration',
  '/primary-school-science': 'challenges',
  '/secondary-school-science': 'replay',
  '/university-virtual-labs': 'editor',
  '/students': 'challenges',
  '/students/titration': 'titration',
  '/students/water-displacement': 'sandbox',
  '/industrial': 'workbench'
};
const challengeAlt = {
  en: 'The daily science challenges and points screen in WhimsyLabs.',
  es: 'Pantalla de retos científicos diarios y puntos en WhimsyLabs.',
  fr: 'Écran des défis scientifiques quotidiens et des points dans WhimsyLabs.',
  de: 'Die täglichen Wissenschaftsaufgaben und Punkte in WhimsyLabs.',
  jp: 'WhimsyLabs の毎日の科学チャレンジとポイントの画面。'
};

function socialImage(baseUrl, route) {
  const locale = route.match(/^\/(es|fr|de|jp)(?=\/)/)?.[1] || 'en';
  const normalized = route.replace(/^\/(es|fr|de|jp)\//, '/').replace(/\/$/, '');
  const subject = require('../src/data/curriculum').hero[normalized];
  const page = subject === 'biology' ? '/students/microscopy' : subject ? '/' + subject : normalized;
  if (page === '/bett' || page === '/blog/' + require('../src/i18n/blogPostSlugs.json').post59) {
    const alt = require('../src/i18n/bettTour.json')[locale].alt;
    return { url: baseUrl + '/bett-stand/sm72.png', width: 1400, height: 896, alt };
  }
  if (page === '/free-labs' || page === '/students/circuits' || page === '/physics-simulator' || page === '/physics') {
    const alt = require('../src/i18n/circuitsStudio.json')[locale].preview;
    return { url: baseUrl + '/labs/circuits/preview.webp', width: 960, height: 720, alt };
  }
  if (page === '/students/virtual-kidney-dissection' || page === '/biology' || page === '/blog') {
    return { url: baseUrl + '/labs/kidney/open.webp', width: 640, height: 564, alt: require('../src/i18n/kidney.json')[locale].title };
  }
  if (page === '/chemistry-simulator' || page === '/chemistry' || page === '/features') {
    return { url: baseUrl + '/labs/titration/preview.webp', width: 960, height: 720, alt: require('../src/i18n/students.json')[locale].challenges.titration.heading };
  }
  if (page === '/students/microscopy' || page === '/virtual-microscope') {
    const alt = require('../src/i18n/microscopyStudio.json')[locale].preview;
    return { url: baseUrl + '/labs/microscopy/preview.webp', width: 960, height: 720, alt };
  }
  const key = routes[page];
  if (!key) return null;
  const [file, width, height, guide] = assets[key];
  const alt = guide ? require('../src/i18n/schoolGuides/' + locale + '.json')[guide].imageAlt
    : key === 'workbench' ? 'An example WhimsyLabs simulation with reagent bottles and glassware on a laboratory bench.'
    : challengeAlt[locale];
  return { url: baseUrl + '/images/' + file, width, height, alt };
}

function imageAltTag(network, image) {
  if (!image.alt) return '';
  const alt = image.alt.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const attr = network === 'og' ? 'property' : 'name';
  return '\n    <meta ' + attr + '="' + network + ':image:alt" content="' + alt + '">';
}

module.exports = { socialImage, imageAltTag, routes };
