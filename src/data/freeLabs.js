const students = require('../i18n/students.json');
const kidney = require('../i18n/kidney.json');

// The static directory and its ItemList must link to the same playable sections.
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
    if (id === 'kidney') {
      return {
        id, subject, heading: kidney[language].title, teaser: kidney[language].question, details: kidney[language].parts.join(" "),
        href: prefix + '/biology/#kidney', image: '/labs/kidney/open.webp',
      };
    }
    const { heading, teaser, description } = students[language].challenges[id];
    const studio = id !== 'water-displacement';
    return {
      id, subject, heading, teaser, details: description,
      href: prefix + '/students/' + id + '/' + (studio ? '#mini-lab' : ''),
      image: studio ? '/labs/' + id + '/preview.webp' : null,
    };
  });
}

module.exports = { freeLabs };
