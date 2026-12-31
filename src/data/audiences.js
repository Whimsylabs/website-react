// The three audience pages share one component. Copy, routes and the FAQ that
// feeds each page's FAQPage schema all come from here.
const copy = {
  en: require('../i18n/audiences/en.json'),
  es: require('../i18n/audiences/es.json'),
  fr: require('../i18n/audiences/fr.json'),
  de: require('../i18n/audiences/de.json'),
  jp: require('../i18n/audiences/jp.json'),
};

const routes = {
  primary: '/primary-school-science',
  secondary: '/secondary-school-science',
  university: '/university-virtual-labs',
};

// The contact form recognises a referral by its route name.
const sources = Object.fromEntries(Object.entries(routes).map(([key, route]) => [key, route.slice(1)]));

function audienceFor(route) {
  return Object.keys(routes).find(key => routes[key] === route);
}

function faqFor(route, language) {
  const key = audienceFor(route);
  return key ? copy[language][key].faq : undefined;
}

module.exports = { copy, routes, sources, audienceFor, faqFor };
