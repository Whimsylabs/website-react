const BLOG_LOCALES = { en: 'en-GB', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', jp: 'ja-JP', ja: 'ja-JP' };

// Posts use date-only publication dates. Fix the locale and timezone so a
// visitor's browser renders the same date as the static build.
export function formatBlogDate(date, language = 'en') {
  return new Date(date).toLocaleDateString(BLOG_LOCALES[language] || BLOG_LOCALES.en, {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
  });
}
