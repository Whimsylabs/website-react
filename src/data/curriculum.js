const copy = {
  en: require('../i18n/curriculum/en.json'),
  es: require('../i18n/curriculum/es.json'),
  fr: require('../i18n/curriculum/fr.json'),
  de: require('../i18n/curriculum/de.json'),
  jp: require('../i18n/curriculum/jp.json'),
};

const routes = {
  gcse: '/gcse-required-practicals',
  alevel: '/a-level-science-practicals',
  ib: '/ib-science-labs',
  ap: '/ap-science-labs',
};

const levels = { gcse: 'GCSE', alevel: 'A-level', ib: 'IB DP', ap: 'AP' };
const hero = { '/ap-science-labs': 'chemistry', '/ib-science-labs': 'physics', '/a-level-science-practicals': 'biology' };
module.exports = { copy, routes, levels, hero };
