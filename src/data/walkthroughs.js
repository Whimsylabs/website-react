// Shared by static metadata and the page players.
const builder = require('../i18n/builderVideo.json');
const assign = require('../i18n/assignVideo.json');
const review = require('../i18n/reviewVideo.json');

const films = {
  '/features': builder,
  '/experiment-builder': builder,
  '/educators': assign,
  '/school-trial': assign,
  '/ai-assessment': review,
  '/ai-grading': review
};

function walkthrough(route, language) {
  const film = films[route];
  if (!film) return null;
  const { note, summary } = builder.copy[language];
  const folder = film.src.slice(0, film.src.lastIndexOf('/'));
  return Object.assign({}, film.copy[language], {
    note, summary, src: film.src, poster: film.poster,
    runtime: film.runtime, duration: film.duration,
    captions: folder + '/' + language + '.vtt',
    id: route === '/features' ? 'lab-builder' : 'walkthrough'
  });
}

// The review film changes screens at these caption boundaries (seconds).
function reviewChapters(language) {
  const labels = require('../i18n/assessmentReview.json')[language].chapters;
  return [3.875, 5.917, 11.792, 18.708].map((start, i) => ({ start, label: labels[i] }));
}

module.exports = { walkthrough, reviewChapters };
