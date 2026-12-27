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
          teaches: lab.skill,
          educationalLevel: lab.level,
          timeRequired: 'PT' + lab.minutes + 'M',
          interactivityType: 'active',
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
  if (route === '/chemistry-simulator' || route === '/virtual-microscope') {
    const scope = route === '/virtual-microscope';
    const tour = (scope ? require('../src/i18n/microscopyStudio.json') : require('../src/i18n/titrationStudio.json'))[lang];
    const path = baseUrl + (scope ? '/labs/microscopy/tour' : '/labs/titration/tour');
    return [subjectVideo(baseUrl, canonicalUrl, scope ? '/biology' : '/chemistry', lang), {
      '@type': 'VideoObject',
      '@id': canonicalUrl + '#bench-film',
      name: tour.headline,
      description: scope ? tour.film : tour.lead,
      thumbnailUrl: path + '.webp',
      contentUrl: path + '.mp4',
      duration: scope ? 'PT8S' : 'PT10S',
      uploadDate: '2026-12-16',
      publisher: { '@id': baseUrl + '/#organization' },
    }];
  }
  if (route === '/physics-simulator') {
    const t = require('../src/i18n/simulators.json')[lang];
    const path = baseUrl + '/labs/subjects/displacement';
    return [subjectVideo(baseUrl, canonicalUrl, '/physics', lang), {
      '@type': 'VideoObject',
      '@id': canonicalUrl + '#displacement',
      name: t.stone,
      description: t.caption,
      thumbnailUrl: path + '.webp',
      contentUrl: path + '.mp4',
      duration: 'PT12S',
      uploadDate: '2026-12-27',
      publisher: { '@id': baseUrl + '/#organization' },
    }];
  }
  const { hero } = require('../src/data/curriculum');
  const film = subjectFilm(hero[route] || route.slice(1), lang);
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
