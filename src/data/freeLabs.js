const students = require('../i18n/students.json');
const kidney = require('../i18n/kidney.json');

// The static directory and its ItemList must link to the same playable sections.
const plans = require('../i18n/lessonPlans.json');
const minutes = { circuits: 10, microscopy: 10, 'water-displacement': 5, kidney: 10, titration: 15 };
const catalogue = [
  ['circuits', 'physics'],
  ['microscopy', 'biology'],
  ['titration', 'chemistry'],
  ['kidney', 'biology'],
  ['water-displacement', 'physics'],
];

function freeLabs(language) {
  const prefix = language === 'en' ? '' : '/' + language;
  return catalogue.map(([id, subject]) => {
    const band = ['titration', 'kidney'].includes(id) ? 'senior' : 'junior';
    const t = plans[language];
    const skill = t[id], level = t[band];
    if (id === 'kidney') {
      return {
        skill, band, level, minutes: minutes[id],
        id, subject, heading: kidney[language].title, teaser: kidney[language].question, details: kidney[language].parts.join(" "),
        href: prefix + '/students/virtual-kidney-dissection/', image: '/labs/kidney/open.webp',
      };
    }
    const { heading, teaser, description } = students[language].challenges[id];
    const studio = id !== 'water-displacement';
    return {
      skill, band, level, minutes: minutes[id],
      id, subject, heading, teaser, details: description,
      href: prefix + '/students/' + id + '/' + (studio ? '#mini-lab' : ''),
      image: studio ? '/labs/' + id + '/preview.webp' : null,
    };
  });
}

module.exports = { freeLabs };
