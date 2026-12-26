const { freeLabs } = require('../src/data/freeLabs');
const media = require('../src/i18n/subjectLabs/media.json');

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
  const subject = route.slice(1);
  const duration = { biology: 'PT12S', chemistry: 'PT16.5S', physics: 'PT12S' }[subject];
  if (!duration) return null;
  const { title, caption } = media[lang][subject];
  const path = baseUrl + '/labs/subjects/' + subject;
  return {
    '@type': 'VideoObject',
    '@id': canonicalUrl + '#lab-film',
    name: title,
    description: caption,
    thumbnailUrl: path + '.webp',
    contentUrl: path + '.mp4',
    duration,
    uploadDate: '2026-12-26',
    publisher: { '@id': baseUrl + '/#organization' },
  };
}

module.exports = { directorySchema, subjectVideo };
