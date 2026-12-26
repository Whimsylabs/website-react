const copy = require('../i18n/subjectLabs/media.json');

// The player, its stills and the VideoObject describe the same silent clips.
const films = {
  biology: { duration: 'PT12S', uploadDate: '2026-12-26' },
  chemistry: { duration: 'PT16.5S', uploadDate: '2026-12-26' },
  physics: { duration: 'PT12S', uploadDate: '2026-12-26' },
};

function subjectFilm(subject, language) {
  if (!Object.prototype.hasOwnProperty.call(films, subject)) return null;
  const words = copy[language] || copy.en;
  const { duration, uploadDate } = films[subject];
  return { duration, uploadDate, words, item: words[subject], path: '/labs/subjects/' + subject };
}

module.exports = { subjectFilm };
