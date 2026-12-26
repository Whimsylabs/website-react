const { freeLabs } = require('../src/data/freeLabs');
const { subjectFilm } = require('../src/data/subjectFilms');

function directorySchema(baseUrl, canonicalUrl, lang, page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': canonicalUrl + '#page',
    url: canonicalUrl,
    name: page.heading,
    description: page.description,
    inLanguage: lang === 'jp' ? 'ja' : lang,
    isAccessibleForFree: true,
    publisher: { '@id': baseUrl + '/#organization' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: freeLabs(lang).map((lab, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LearningResource',
          name: lab.heading,
          description: lab.teaser,
          url: baseUrl + lab.href,
          ...(lab.image && { image: baseUrl + lab.image }),
          isAccessibleForFree: true,
          learningResourceType: 'Interactive exercise',
        },
      })),
    },
  };
}

function subjectVideo(baseUrl, canonicalUrl, route, lang) {
  const film = subjectFilm(route.slice(1), lang);
  if (!film) return null;
  const { item: { title, caption }, duration, uploadDate } = film;
  const path = baseUrl + film.path;
  return {
    '@type': 'VideoObject',
    '@id': canonicalUrl + '#lab-film',
    name: title,
    description: caption,
    thumbnailUrl: path + '.webp',
    contentUrl: path + '.mp4',
    duration,
    uploadDate,
    publisher: { '@id': baseUrl + '/#organization' },
  };
}

module.exports = { directorySchema, subjectVideo };
