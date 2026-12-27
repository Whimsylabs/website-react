const directory = require('./freeLabs.json');
const students = require('./students.json');
const guides = require('./schoolGuides/metadata.json');

// These are also used for the sitemap, breadcrumbs and English reference index.
function learningPageMetadata(lang) {
  const sim = require('./simulators.json')[lang];
  const pages = {
    '/free-labs': directory[lang],
    '/virtual-microscope': require('./virtualMicroscope.json')[lang],
    '/chemistry-simulator': require('./chemistrySimulator.json')[lang],
    '/physics-simulator': { title: sim.title, heading: sim.heading, description: sim.description },
    '/students/virtual-kidney-dissection': {
      title: sim.renalTitle, heading: require('./kidney.json')[lang].title, description: sim.renalDesc,
    },
  };
  for (const [slug, translations] of Object.entries(guides)) {
    pages['/' + slug] = translations[lang];
  }
  for (const [slug, challenge] of Object.entries(students[lang].challenges)) {
    const { title, description, teaser } = challenge;
    pages['/students/' + slug] = { title, description, teaser };
  }
  return pages;
}

module.exports = learningPageMetadata;
