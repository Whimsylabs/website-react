/**
 * Metadata Injection System - Extracts and injects SEO metadata into static HTML
 */

// Escape text only at the HTML boundary. JSON-LD still needs the original values.
function htmlText(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Import translations for multilingual metadata
const { directorySchema, subjectVideo } = require('./lab-media');
const { schoolProduct, featurePage, videoSchema } = require('./school-product');
const studentCopy = require("../src/i18n/students.json");
const { socialImage, imageAltTag } = require('./seo-social-image');
const learningPageMetadata = require("../src/i18n/learningPageMetadata");
const titration = require("../src/i18n/titrationStudio.json");
const microscopy = require("../src/i18n/microscopyStudio.json");
const circuits = require("../src/i18n/circuitsStudio.json");
const { translations } = require('../src/i18n/translations.js');
// Single source of truth for localized grant-page metadata (shared with build.js)
const { getGrantMetadata } = require('../src/data/grantMetadata');
// Per-post language allowlist (keyed by slug, build codes en/es/fr/de/jp). Region-specific
// posts only emit hreflang for the languages they are actually published in.
const blogPostLanguageRestrictions = require('../src/i18n/blogPostLanguageRestrictions.json');
// Static routes published in English only (no translated copy exists).
const englishOnlyRoutes = require('../src/i18n/englishOnlyRoutes.json');

class MetadataInjector {
  constructor() {
    this.baseUrl = 'https://whimsylabs.ai';
  }

  /**
   * Extract metadata from React Helmet context
   * @param {Object} helmetContext - Helmet context from server-side rendering
   * @returns {Object} - Extracted metadata
   */
  extractHelmetMetadata(helmetContext) {
    if (!helmetContext || !helmetContext.helmet) {
      return {};
    }

    const helmet = helmetContext.helmet;
    
    return {
      title: helmet.title?.toString() || '',
      meta: helmet.meta?.toString() || '',
      link: helmet.link?.toString() || '',
      script: helmet.script?.toString() || '',
      style: helmet.style?.toString() || ''
    };
  }

  /**
   * Get default metadata for a route
   * @param {string} route - The route path
   * @returns {Object} - Default metadata
   */
  getDefaultMetadata(route) {
    // Extract language from route (e.g., /es/blog/ → es, /jp/faq/ → jp)
    const langMatch = route.match(/^\/([a-z]{2})(?=\/|$)/);
    const routeLang = langMatch ? langMatch[1] : 'en';
    // Map jp to ja for translations lookup (Japanese uses 'jp' in URLs but 'ja' internally might vary)
    const lang = routeLang === 'jp' ? 'jp' : routeLang;
    
    // Get translations for this language, fallback to English
    const t = translations[lang] || translations.en;
    
    // Normalize route by stripping language prefix (e.g., /jp/blog/ → /blog/, /es/educators/ → /educators/)
    const normalizedRoute = route.replace(/^\/[a-z]{2}(?=\/|$)/, '').replace(/\/$/, '') || '/';

    // Use translated metadata where available, with English fallbacks
    const metaInfo = {
      ...learningPageMetadata(lang),
      '/': {
        title: t.landingDemo?.title || 'WhimsyLabs Virtual Science Lab | Award-Winning Software for STEM Education',
        description: t.landingDemo?.description || 'WhimsyLabs provides interactive virtual lab software for Biology, Chemistry, and Physics. Our online lab simulations enhance STEM education in schools across the EU.',
        keywords: 'virtual lab software, virtual science lab, online lab simulation, science simulation software, STEM virtual labs for schools, virtual lab for schools, in-lab guidance, VR science lab, interactive lab simulation, physics-first virtual lab',
      },
      '/blog': {
        title: t.blog?.title || 'Science Education Blog | WhimsyLabs Virtual Lab Insights',
        description: t.blog?.description || 'Stay updated with WhimsyLabs\' latest developments in virtual laboratory technology, teaching strategies, and STEM education resources for educators.',
        keywords: 'virtual laboratory technology, STEM education resources, AI in science education, VR STEM learning, gamified science learning, science teaching tools, EdTech blog, science education',
      },
      '/students': { title: studentCopy[lang].title, description: studentCopy[lang].description, keywords: 'student virtual science lab, classroom trial, water displacement' },
      '/educators': {
        title: t.services?.title || 'Virtual Lab for Schools | WhimsyLabs Education Services',
        description: t.services?.description || 'Discover WhimsyLabs\' customizable virtual lab solutions for enhancing science education through AI-driven simulations, remote learning, and interactive experiments.',
        keywords: 'virtual lab for schools, classroom lab software, K-12 virtual lab, virtual lab for teachers, school science software, STEM teacher shortage solution, lab equipment cost reduction, custom virtual lab',
      },
      '/features': {
        title: t.features?.title || 'Virtual Lab Features & Practical Assessment | WhimsyLabs',
        description: t.features?.description || 'Explore WhimsyLabs\' powerful features including realistic physics simulations, AI-driven assessment, cross-platform accessibility, and immersive STEM experiments.',
        keywords: 'physics simulation, in-lab guidance, hands-on virtual learning, interactive lab simulation, VR science lab, real-time physics simulation, automated lab assessment, virtual laboratory features',
      },
      '/faq': {
        title: t.faq?.title || 'Virtual Science Lab FAQ | WhimsyLabs Questions & Answers',
        description: t.faq?.description || 'Get answers to common questions about WhimsyLabs virtual lab software, online lab simulations, and how our STEM virtual labs help students and educators.',
        keywords: 'virtual lab FAQ, virtual science lab questions, online lab simulation help, safe lab experiments, virtual dissection, VR lab for schools',
      },
      '/contact': {
        title: t.contact?.title || 'Contact Us | WhimsyLabs Virtual Lab Software',
        description: t.contact?.description || 'Get in touch with WhimsyLabs to request a trial for your school or ask questions about our virtual lab software for STEM education.',
        keywords: 'contact WhimsyLabs, virtual lab trial, virtual lab demo request, school science software inquiry',
      },
      '/bett': require('../src/i18n/bettTour.json')[lang].meta,
      '/bett-2026': {
        title: t.bett?.title || 'WhimsyLabs at BETT | Virtual Science Labs',
        description: t.bett?.description || 'WhimsyLabs was featured in Tech & Learning’s Best of BETT 2026 and won the 2025 Kids Judge Bett award for Best Science Lab (Start Up).',
        keywords: 'Tech & Learning Best of BETT 2026, Kids Judge Bett, virtual science lab, science education technology',
      },
      '/privacy': {
        title: t.privacy?.title || 'Privacy Policy | WhimsyLabs Virtual Lab Software',
        description: t.privacy?.description || 'Read WhimsyLabs privacy policy to understand how we protect your data and privacy when using our virtual laboratory software for STEM education.',
        keywords: 'WhimsyLabs privacy policy, virtual lab data protection, student data privacy, EdTech privacy',
      },
      '/industrial': {
        // English-only route (src/i18n/englishOnlyRoutes.json): no translation lookup.
        title: 'SafeLab by WhimsyLabs | Industrial Safety Training',
        description: 'SafeLab is a UK pilot for process operators and lab technicians. Rehearse safety and quality procedures on desktop or in VR, then review the session with a supervisor.',
        keywords: 'industrial safety training simulation, COSHH training, spill response training, VR safety training, process operator training, lab technician training, competency assessment, ISO 9001 training records',
      },
      '/industrial-v2': {
        // Internal design concept, English-only, noindex.
        title: 'Industrial Safety Training Simulation (Preview) | WhimsyLabs',
        description: 'Preview of the redesigned SafeLab page: simulation training for process and lab staff covering COSHH handling, spill response and quality procedures, on standard PCs or VR.',
        keywords: '',
      },
      '/data-security': {
        title: t.dataSecurity?.title || 'Student Data Security | WhimsyLabs Virtual Lab Software',
        description: t.dataSecurity?.description || 'Find out how WhimsyLabs handles student data, what schools can review and who to contact with security questions.',
        keywords: 'student data privacy, EdTech security, virtual lab data protection, school data security',
      },
      '/grants': getGrantMetadata('/grants', routeLang),
      '/grants/royal-society': getGrantMetadata('/grants/royal-society', routeLang),
      '/grants/science-community': getGrantMetadata('/grants/science-community', routeLang),
      '/grants/british-science-week': getGrantMetadata('/grants/british-science-week', routeLang),
      '/grants/armourers': getGrantMetadata('/grants/armourers', routeLang),
      '/grants/uk-school-funding': getGrantMetadata('/grants/uk-school-funding', routeLang),
      '/grants/us-education': getGrantMetadata('/grants/us-education', routeLang),
      '/grants/japan-education': getGrantMetadata('/grants/japan-education', routeLang),
      '/grants/erasmus-plus': getGrantMetadata('/grants/erasmus-plus', routeLang),
      '/grants/inclusive-mainstream-fund': getGrantMetadata('/grants/inclusive-mainstream-fund', routeLang),
      '/chemistry': {
        title: t.chemistry?.title || 'Virtual Chemistry Lab | Interactive Chemistry Simulations | WhimsyLabs',
        description: t.chemistry?.description || 'Explore interactive virtual chemistry experiments with realistic simulations. Safe, unlimited practice for titrations, reactions, and molecular chemistry.',
        keywords: 'virtual chemistry lab, chemistry simulations, online chemistry experiments, titration simulation, molecular modelling, GCSE chemistry, A-level chemistry, IB chemistry, AP chemistry',
      },
      '/biology': {
        title: t.biology?.title || 'Virtual Biology Lab | Interactive Biology Simulations | WhimsyLabs',
        description: t.biology?.description || 'Explore interactive virtual biology experiments with realistic simulations. Dissections, microscopy, and cellular biology without ethical concerns.',
        keywords: 'virtual biology lab, biology simulations, online biology experiments, virtual dissection, microscopy simulation, GCSE biology, A-level biology, IB biology, AP biology',
      },
      '/physics': {
        title: t.physics?.title || 'Virtual Physics Lab | Interactive Physics Simulations | WhimsyLabs',
        description: t.physics?.description || 'Explore interactive virtual physics experiments with realistic simulations. Mechanics, electricity, waves, and more with real-time data collection.',
        keywords: 'virtual physics lab, physics simulations, online physics experiments, circuit simulation, mechanics simulation, GCSE physics, A-level physics, IB physics, AP physics',
      },
      '/ai-assessment': {
        title: t.aiAssessment?.title || 'AI Assessment of Practical Science Skills | WhimsyLabs',
        description: t.aiAssessment?.description || "Review how WhimsyLabs assesses pupils’ technique and equipment choices. Replay a practical and see how a question can follow from the pupil’s own actions.",
        keywords: 'Practical assessment, process-based assessment, teacher review, practical skills assessment, science lab grading, AI assessment schools',
      },
      '/choose-virtual-lab': {
        title: t.chooseVirtualLab?.title || "How to Choose Virtual Lab Software: A Buyer's Guide",
        description: t.chooseVirtualLab?.description || 'Try a titration in your browser, then see how to check for pupil freedom, teacher replays and practical marking in a school trial.',
        keywords: "choose virtual lab software, virtual lab comparison, best virtual lab software, virtual lab buyer's guide, virtual lab checklist",
      },
      '/send': {
        title: t.sendScience?.title || 'Accessible Science Practicals for SEND | WhimsyLabs',
        description: t.sendScience?.description || 'Virtual labs built for SEND: control remapping, text-to-speech, self-paced practicals, and evidence for the 2026 SEND White Paper.',
        keywords: 'SEND science practicals, accessible virtual labs, SEND white paper 2026, inclusive science education, special educational needs science',
      },
    };

    if (!metaInfo[normalizedRoute]) {
      // A route missing from this table would silently ship the homepage
      // title/description — make the fallback loud so it gets fixed.
      console.warn(`⚠️ No metadata entry for route "${normalizedRoute}" - falling back to homepage metadata`);
    }
    return metaInfo[normalizedRoute] || metaInfo['/'];
  }

  /**
   * Generate canonical and hreflang tags
   * @param {string} route - The route path
   * @returns {string} - HTML canonical and hreflang tags
   */
  generateCanonicalAndHreflangTags(route) {
    // Extract language from route
    const langMatch = route.match(/^\/([a-z]{2})\//);
    const language = langMatch ? langMatch[1] : null;
    
    let baseRoute;
    
    if (language) {
      // For language-specific routes, extract base route without language
      baseRoute = route.replace(`/${language}`, '');
    } else {
      // For main English routes
      baseRoute = route;
    }
    
    // Ensure trailing slash consistency - always add trailing slash except for root
    if (baseRoute !== '/' && !baseRoute.endsWith('/')) {
      baseRoute += '/';
    }
    
    // Canonical points to self (each language page is canonical for its language)
    let canonicalRoute = route;
    if (canonicalRoute !== '/' && !canonicalRoute.endsWith('/')) {
      canonicalRoute += '/';
    }
    
    let tags = `
    <link rel="canonical" href="${this.baseUrl}${canonicalRoute}">`;
    
    // Add hreflang tags for international versions - ensure consistent trailing slash handling
    const languages = ['en', 'de', 'es', 'fr', 'ja'];
    const languageMap = { 'en': '', 'de': '/de', 'es': '/es', 'fr': '/fr', 'ja': '/jp' };

    // Region-specific posts: only emit hreflang for languages they are published in
    const blogSlugMatch = baseRoute.match(/^\/blog\/([^/]+)\/$/);
    let allowedLangs = blogSlugMatch ? blogPostLanguageRestrictions[blogSlugMatch[1]] : null;

    // English-only static routes: self-referencing hreflang only, so we never
    // point at /es/... etc. pages that are deliberately not built.
    if (englishOnlyRoutes.includes(baseRoute.replace(/\/$/, ''))) {
      allowedLangs = ['en'];
    }

    for (const lang of languages) {
      // Map hreflang code 'ja' to the build/URL code 'jp' used in the allowlist
      const buildCode = lang === 'ja' ? 'jp' : lang;
      if (allowedLangs && !allowedLangs.includes(buildCode)) continue;
      const langPrefix = languageMap[lang];
      // Build the full URL ensuring no double slashes and consistent trailing slashes
      let hreflangUrl;
      if (baseRoute === '/') {
        // Root case: /en => /, /de => /de/, etc.
        hreflangUrl = langPrefix === '' ? `${this.baseUrl}/` : `${this.baseUrl}${langPrefix}/`;
      } else {
        // Non-root case: ensure baseRoute has trailing slash and combine properly
        const normalizedBaseRoute = baseRoute.endsWith('/') ? baseRoute : baseRoute + '/';
        hreflangUrl = `${this.baseUrl}${langPrefix}${normalizedBaseRoute}`;
      }
      
      tags += `
    <link rel="alternate" hreflang="${lang}" href="${hreflangUrl}">`;
    }
    
    // Add x-default hreflang pointing to English with consistent format
    let xDefaultUrl;
    if (baseRoute === '/') {
      xDefaultUrl = `${this.baseUrl}/`;
    } else {
      const normalizedBaseRoute = baseRoute.endsWith('/') ? baseRoute : baseRoute + '/';
      xDefaultUrl = `${this.baseUrl}${normalizedBaseRoute}`;
    }
    
    tags += `
    <link rel="alternate" hreflang="x-default" href="${xDefaultUrl}">`;
    
    return tags;
  }

  /**
   * Generate basic meta tags
   * @param {string} route - The route path
   * @param {Object} customMeta - Custom metadata to override defaults
   * @returns {string} - HTML meta tags
   */
  generateBasicMetaTags(route, customMeta = {}) {
    const defaultMeta = this.getDefaultMetadata(route);
    const meta = { ...defaultMeta, ...customMeta };
    
    return `
    <title>${htmlText(meta.title)}</title>
    <meta name="description" content="${htmlText(meta.description)}">
    <meta name="keywords" content="${htmlText(meta.keywords)}">
    <meta name="robots" content="index, follow">
    <meta name="author" content="WhimsyLabs">${this.generateCanonicalAndHreflangTags(route)}`;
  }

  /**
   * Get the og:locale value for a given language code
   * @param {string} langCode - Language code (en, es, fr, de, jp)
   * @returns {string} - Proper og:locale value (e.g., en_GB, fr_FR)
   */
  getOgLocale(langCode) {
    const localeMap = {
      'en': 'en_GB',
      'es': 'es_ES',
      'fr': 'fr_FR',
      'de': 'de_DE',
      'jp': 'ja_JP'
    };
    return localeMap[langCode] || 'en_GB';
  }

  /**
   * Resolve the best social-share image for a route.
   * Prefer the route screenshot or the first blog image, then the demo thumbnail.
   * @param {string} route - The route path
   * @param {Object} data - Route data (data.contentHtml for blog posts)
   * @returns {{url: string, width: number|null, height: number|null}}
   */
  resolveOgImage(route, data = {}) {
    const shot = socialImage(this.baseUrl, route);
    if (shot) return shot;
    if (typeof data.contentHtml === 'string') {
      const imgMatch = data.contentHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (imgMatch) {
        const src = imgMatch[1];
        if (/^https?:\/\//i.test(src)) {
          return { url: src, width: null, height: null };
        }
        if (src.startsWith('/')) {
          return { url: `${this.baseUrl}${src}`, width: null, height: null };
        }
      }
    }
    return {
      url: 'https://res.cloudinary.com/dgrrhld5t/video/upload/so_0,w_1280,h_720,c_fill/Whimsylabs_Short_1_ushm4f.jpg',
      width: 1280,
      height: 720
    };
  }

  /**
   * Generate Open Graph meta tags
   * @param {string} route - The route path
   * @param {Object} customMeta - Custom metadata
   * @returns {string} - HTML Open Graph meta tags
   */
  generateOpenGraphTags(route, customMeta = {}) {
    const defaultMeta = this.getDefaultMetadata(route);
    const meta = { ...defaultMeta, ...customMeta };

    // Ensure consistent trailing slash for og:url to match canonical URL
    const normalizedRoute = route.endsWith('/') ? route : route + '/';

    // Extract language from route (e.g., /fr/blog/ -> fr)
    const langMatch = route.match(/^\/([a-z]{2})\//);
    const langCode = langMatch ? langMatch[1] : 'en';
    const ogLocale = this.getOgLocale(langCode);

    const ogImage = this.resolveOgImage(route, customMeta);
    const ogImageDimensions = ogImage.width
      ? `
    <meta property="og:image:width" content="${ogImage.width}">
    <meta property="og:image:height" content="${ogImage.height}">`
      : '';

    // Blog posts are articles, not generic website pages
    const isBlogPost = /\/blog\/[^/]+/.test(route);
    const ogType = isBlogPost ? 'article' : 'website';
    let articleTags = '';
    if (isBlogPost) {
      const published = customMeta.date || customMeta.datePublished;
      const modified = customMeta.dateModified || published;
      if (published) {
        articleTags += `
    <meta property="article:published_time" content="${published}">
    <meta property="article:modified_time" content="${modified}">`;
      }
      articleTags += `
    <meta property="article:author" content="https://www.linkedin.com/in/drmarisafrench/">
    <meta property="article:section" content="STEM Education">`;
    }

    return `
    <meta property="og:title" content="${htmlText(meta.title)}">
    <meta property="og:description" content="${htmlText(meta.description)}">
    <meta property="og:url" content="${this.baseUrl}${normalizedRoute}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:site_name" content="WhimsyLabs">
    <meta property="og:locale" content="${ogLocale}">
    <meta property="og:image" content="${htmlText(ogImage.url)}">${ogImageDimensions}${imageAltTag('og', ogImage)}${articleTags}`;
  }

  /**
   * Generate Twitter Card meta tags
   * @param {string} route - The route path
   * @param {Object} customMeta - Custom metadata
   * @returns {string} - HTML Twitter Card meta tags
   */
  generateTwitterCardTags(route, customMeta = {}) {
    const image = this.resolveOgImage(route, customMeta);
    const defaultMeta = this.getDefaultMetadata(route);
    const meta = { ...defaultMeta, ...customMeta };

    return `
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${htmlText(meta.title)}">
    <meta name="twitter:description" content="${htmlText(meta.description)}">
    <meta name="twitter:image" content="${htmlText(image.url)}">${imageAltTag('twitter', image)}`;
  }

  /**
   * Generate structured data (JSON-LD) for a route
   * @param {string} route - The route path
   * @param {Object} data - Optional data object (for blog posts, etc.)
   * @returns {string} - JSON-LD structured data script tags
   */
  generateStructuredData(route, data = {}) {
    // Extract language from route
    const langMatch = route.match(/^\/([a-z]{2})\//);
    const language = langMatch ? langMatch[1] : 'en';
    const langCode = language === 'jp' ? 'ja' : language;

    // Schema translations for blog learning resources
    const schemaTranslations = {
      en: {
        educationalUse: [
          "Professional development",
          "Self-study",
          "Research",
          "Teaching resource"
        ]
      },
      es: {
        educationalUse: [
          "Desarrollo profesional",
          "Autoestudio",
          "Investigación",
          "Recurso didáctico"
        ]
      },
      fr: {
        educationalUse: [
          "Développement professionnel",
          "Auto-apprentissage",
          "Recherche",
          "Ressource pédagogique"
        ]
      },
      de: {
        educationalUse: [
          "Berufliche Entwicklung",
          "Selbststudium",
          "Forschung",
          "Lehrmittel"
        ]
      },
      ja: {
        educationalUse: [
          "専門能力開発",
          "自己学習",
          "研究",
          "教育リソース"
        ]
      }
    };

    const t = schemaTranslations[langCode] || schemaTranslations.en;

    // All page URLs in schema must match the canonical form exactly (trailing slash)
    const canonicalRoute = route === '/' ? '/' : (route.endsWith('/') ? route : `${route}/`);
    const canonicalUrl = `${this.baseUrl}${canonicalRoute}`;

    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${this.baseUrl}/#organization`,
      "name": "WhimsyLabs",
      "url": `${this.baseUrl}/`,
      "logo": `${this.baseUrl}/logo.png`,
      "description": "WhimsyLabs develops virtual science laboratories for schools and universities and SafeLab simulation training for industrial process and laboratory staff.",
      "founder": {
        "@type": "Person",
        "name": "Dr Marisa French",
        "sameAs": "https://www.linkedin.com/in/drmarisafrench/"
      },
      "sameAs": [
        "https://www.youtube.com/@whimsylabs",
        "https://bsky.app/profile/whimsylabs.bsky.social"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "inquiries@whimsylabs.ai",
        "contactType": "customer service"
      },
      "knowsAbout": [
        "Virtual Laboratory Software",
        "STEM Education",
        "AI Assessment",
        "Science Education Technology"
      ],
      "award": [
        "BETT 2025 Kids Judge Award Winner - Best Science Lab (Start Up)",
        "Converge Challenge Finalist"
      ]
    };

    // WebSite schema gives Google an explicit site-name signal
    const webSiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "WhimsyLabs",
      "url": `${this.baseUrl}/`,
      "inLanguage": langCode,
      "publisher": {
        "@type": "Organization",
        "name": "WhimsyLabs",
        "url": `${this.baseUrl}/`
      }
    };

    let schemas = [organizationSchema, webSiteSchema];

    if (data.archive?.length) {
      const { spotlight, recent } = require('../src/data/blogIndex.json');
      const slugs = require('../src/i18n/blogPostSlugs.json');
      const featured = data.archive.find(post => post.id === slugs[spotlight]);
      const visible = new Set([featured, ...data.archive.slice(0, recent)].filter(Boolean));
      const url = this.baseUrl + (language === 'en' ? '' : '/' + language) + '/blog/';
      const meta = translations[language].blog;
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: meta.title, description: meta.description, url,
        inLanguage: langCode,
        publisher: { '@type': 'Organization', name: 'WhimsyLabs', url: this.baseUrl },
        blogPost: Array.from(visible, post => ({
          '@type': 'BlogPosting', headline: post.title, url: url + post.id + '/',
          datePublished: post.date, dateModified: post.dateModified || post.date,
          image: post.previewImage && new URL(post.previewImage.src, url).href
        }))
      });
    }

    const siteLanguage = langCode === 'ja' ? 'jp' : langCode;
    const learningRoute = canonicalRoute.replace(/^\/[a-z]{2}\//, '/').replace(/\/$/, '');
    const learningPage = learningPageMetadata(siteLanguage)[learningRoute];
    const { routes, levels } = require('../src/data/curriculum');
    const course = Object.keys(routes).find(key => routes[key] === learningRoute);
    const video = videoSchema(this.baseUrl, canonicalUrl, learningRoute, siteLanguage)
      || subjectVideo(this.baseUrl, canonicalUrl, learningRoute, siteLanguage);
    if (learningRoute === '/free-labs') {
      schemas.push(directorySchema(this.baseUrl, canonicalUrl, siteLanguage, learningPage));
    } else if (learningPage) {
      const activity = learningRoute.startsWith('/students/') || ['/physics-simulator', '/chemistry-simulator', '/virtual-microscope'].includes(learningRoute);
      const studio = {
        '/students/titration': titration, '/students/microscopy': microscopy, '/students/circuits': circuits,
      }[learningRoute]?.[siteLanguage];
      schemas.push({
        "@context": "https://schema.org",
        "@type": activity || course ? "LearningResource" : "WebPage",
        ...(course && {
          educationalLevel: levels[course], isAccessibleForFree: true,
          learningResourceType: 'Practice questions', interactivityType: 'mixed',
          teaches: learningPage.description
        }),
        "@id": canonicalUrl + '#page',
        "url": canonicalUrl,
        "name": learningPage.heading || learningPage.title,
        "image": this.resolveOgImage(route).url,
        "description": learningPage.description,
        "inLanguage": langCode,
        "publisher": { "@id": this.baseUrl + '/#organization' },
        "audience": { "@type": "EducationalAudience", "educationalRole": activity ? "student" : "teacher" },
        ...(video && { video }),
        ...(activity && { "isAccessibleForFree": true, "learningResourceType": "Interactive exercise",
          "interactivityType": "active", "teaches": learningPage.teaser || learningPage.description }),
        ...(studio && {
          "hasPart": ['full-lab', 'mini-lab'].map(id => ({
            "@type": "WebPageElement", "url": canonicalUrl + '#' + id,
            "name": id === 'mini-lab' ? studio.tag : titration[siteLanguage].full
          }))
        })
      });
    }

    // Audience pages show a short FAQ. The schema uses the same translated
    // questions and answers as the page, so the two cannot drift apart.
    const audienceFaq = require('../src/data/audiences').faqFor(learningRoute, siteLanguage);
    if (audienceFaq) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': canonicalUrl + '#questions',
        inLanguage: langCode,
        mainEntity: audienceFaq.map(([question, answer]) => ({
          '@type': 'Question', name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      });
    }

    if (learningRoute === '/school-trial' || learningRoute === '/school-pricing') {
      const trial = learningRoute === '/school-trial';
      const demo = videoSchema(this.baseUrl, canonicalUrl, trial ? '/ai-grading' : '/experiment-builder', siteLanguage);
      schemas.push({ '@context': 'https://schema.org', ...demo, '@id': canonicalUrl + (trial ? '#grading-preview' : '#builder-preview') });
    }
    if (learningRoute === '/ai-assessment') {
      const assignment = videoSchema(this.baseUrl, canonicalUrl, '/educators', siteLanguage);
      schemas.push({
        '@context': 'https://schema.org', ...assignment,
        '@id': canonicalUrl + '#assignment'
      });
    }
    if (learningRoute === '/features') {
      schemas.push(featurePage(this.baseUrl, canonicalUrl, siteLanguage));
    } else if (!learningPage && video) {
      schemas.push({ '@context': 'https://schema.org', ...video, mainEntityOfPage: canonicalUrl });
    }

    if (canonicalRoute === '/industrial/') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": canonicalUrl + '#safelab',
        "name": "SafeLab by WhimsyLabs",
        "image": this.resolveOgImage(route).url,
        "url": canonicalUrl,
        "applicationCategory": "TrainingApplication",
        "operatingSystem": "PC and VR",
        "description": "UK pilot for process operators and laboratory technicians practising safety and quality procedures in SafeLab.",
        "publisher": { "@id": this.baseUrl + '/#organization' },
        "audience": { "@type": "Audience", "audienceType": "Industrial process operators and laboratory technicians" }
      });
    }

    // Add route-specific schemas
    if (route === '/' || route.match(/^\/[a-z]{2}\/?$/)) {
      const productSchema = {
        "@context": "https://schema.org",
        ...schoolProduct(this.baseUrl),
        "description": this.getDefaultMetadata(route).description,
        "award": [
          "BETT 2025 Kids Judge Award Winner - Best Science Lab (Start Up)"
        ]
      };
      schemas.push(productSchema);

    }

    // Generate Breadcrumb schema for non-home pages (except blog posts which have their own)
    const normalizedRoute = route.replace(/\/$/, ''); // Remove trailing slash
    const isBlogPost = route.includes('/blog/') && route !== '/blog' && !route.endsWith('/blog/') && !route.endsWith('/blog');
    const isHomePage = route === '/' || route.match(/^\/[a-z]{2}\/?$/);
    
    if (!isHomePage && !isBlogPost) {
      // Extract language and base path
      const langMatch = route.match(/^\/([a-z]{2})\//);
      const routeLang = langMatch ? langMatch[1] : 'en';
      const basePath = langMatch ? route.replace(`/${langMatch[1]}`, '') : route;
      const langPrefix = routeLang === 'en' ? '' : `/${routeLang}`;
      
      // Build breadcrumb items
      const breadcrumbItems = [{
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${this.baseUrl}${langPrefix}/`
      }];
      
      // Parse path parts (excluding language)
      const pathParts = basePath.split('/').filter(p => p && !['de', 'es', 'fr', 'jp'].includes(p));
      let currentUrl = `${this.baseUrl}${langPrefix}`;
      
      // Acronyms and proper names the generic title-casing below would get wrong
      const breadcrumbLabels = {
        'students': studentCopy[routeLang]?.students,
        'educators': studentCopy[routeLang]?.educators,
        'industrial': 'SafeLab',
        'faq': 'FAQ',
        'bett': 'Bett 2027',
        'bett-2026': 'Bett 2026',
        'send': 'SEND',
        'ai-assessment': 'AI Assessment',
        'royal-society': 'Royal Society',
        'british-science-week': 'British Science Week',
        'uk-school-funding': 'UK School Funding',
        'us-education': 'US Education',
        'erasmus-plus': 'Erasmus Plus',
        'inclusive-mainstream-fund': 'Inclusive Mainstream Fund'
      };
      pathParts.forEach((part, index) => {
        currentUrl += `/${part}`;
        const name = (learningPage && index === pathParts.length - 1 && (learningPage.heading || learningPage.title)) || breadcrumbLabels[part] ||
          part.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": breadcrumbItems.length + 1,
          "name": name,
          "item": currentUrl + '/'
        });
      });
      
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      };
      schemas.push(breadcrumbSchema);
    }

    // Generate VideoObject schema for homepage video
    if (isHomePage) {
      const videoSchema = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": "WhimsyLabs Virtual Laboratory Demo",
        "description": "Watch a demonstration of equipment and experiments in the WhimsyLabs virtual science lab.",
        "thumbnailUrl": "https://res.cloudinary.com/dgrrhld5t/video/upload/so_0,w_1280,h_720,c_fill/Whimsylabs_Short_1_ushm4f.jpg",
        "uploadDate": "2026-01-30",
        "contentUrl": "https://res.cloudinary.com/dgrrhld5t/video/upload/q_auto/Whimsylabs_Short_1_ushm4f.webm",
        "embedUrl": `${this.baseUrl}/`,
        "publisher": {
          "@type": "Organization",
          "name": "WhimsyLabs",
          "logo": {
            "@type": "ImageObject",
            "url": `${this.baseUrl}/logo.png`
          }
        },
        "educationalLevel": "Secondary Education, Higher Education",
        "learningResourceType": "Video",
        "teaches": [
          "Virtual laboratory techniques",
          "STEM education technology",
          "Interactive science simulations"
        ]
      };
      schemas.push(videoSchema);
    }

    // No Review markup: testimonials about our own product published on our own
    // site are "self-serving" under Google's review snippet policy. Awards are
    // carried on the Organization and SoftwareApplication schemas instead.

    // Generate FAQ schema for all language versions of FAQ page
    if (route === '/faq' || route === '/faq/' || route.includes('/faq/') || route.endsWith('/faq')) {
      // Dynamically load ALL FAQ items in the page's language so the schema
      // matches the visible content (Google flags EN schema on translated pages)
      const { getAllFAQItems } = require('../src/i18n/faqDataGenerator.js');
      const allFAQs = getAllFAQItems(langCode);

      // Helper to strip HTML tags
      const stripHtml = (html) => {
        if (!html) return '';
        return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      };

      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": allFAQs.map(faq => ({
          "@type": "Question",
          "name": stripHtml(faq.question),
          "acceptedAnswer": {
            "@type": "Answer",
            "text": stripHtml(faq.answer)
          }
        }))
      };
      schemas.push(faqSchema);
    }

    // Generate BlogPosting schema for blog posts
    if (route.includes('/blog/') && route !== '/blog' && !route.endsWith('/blog/')) {
      // Language was already extracted at the top of the function
      const inLanguage = langCode === 'en' ? 'en-GB' : langCode;

      // Word count from the rendered article content when available
      // (data.contentHtml is set by build.js after SSR-rendering the post,
      // data.content is the post's JSX element); fall back to a conservative
      // default rather than fabricating a number from the description length.
      let wordCount = 1000;
      try {
        let contentMarkup = null;
        if (typeof data.contentHtml === 'string') {
          contentMarkup = data.contentHtml;
        } else if (data.content) {
          const { renderToStaticMarkup } = require('react-dom/server');
          contentMarkup = renderToStaticMarkup(data.content);
        }
        if (contentMarkup) {
          const words = contentMarkup
            .replace(/<[^>]*>/g, ' ')
            .trim()
            .split(/\s+/)
            .filter(Boolean).length;
          if (words > 0) wordCount = words;
        }
      } catch (e) {
        // Keep the default if the content can't be rendered outside React
      }
      // Estimated reading time (assuming 200 words per minute)
      const readingMinutes = Math.max(3, Math.ceil(wordCount / 200));

      const blogPostSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": data.title || "WhimsyLabs Blog Post",
        "description": data.description || "",
        "image": (() => {
          const img = this.resolveOgImage(route, data);
          const imageObject = { "@type": "ImageObject", "url": img.url };
          if (img.width) {
            imageObject.width = img.width;
            imageObject.height = img.height;
          }
          return imageObject;
        })(),
        "datePublished": data.date || data.datePublished || new Date().toISOString().split('T')[0],
        "dateModified": data.dateModified || data.date || data.datePublished || new Date().toISOString().split('T')[0],
        "author": {
          "@type": "Person",
          "name": "Marisa French",
          "url": "https://www.linkedin.com/in/drmarisafrench/",
          "sameAs": [
            "https://www.linkedin.com/in/drmarisafrench/"
          ]
        },
        "publisher": {
          "@type": "Organization",
          "name": "WhimsyLabs",
          "url": `${this.baseUrl}/`,
          "logo": {
            "@type": "ImageObject",
            "url": `${this.baseUrl}/logo.png`,
            "width": 1200,
            "height": 630
          }
        },
        "url": canonicalUrl,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        },
        "timeRequired": `PT${readingMinutes}M`,
        "articleSection": "STEM Education Technology",
        "wordCount": wordCount,
        "inLanguage": inLanguage,
        "isAccessibleForFree": true,
        "about": [
          {
            "@type": "Thing",
            "name": "Virtual Laboratory Technology"
          },
          {
            "@type": "Thing",
            "name": "STEM Education"
          },
          {
            "@type": "Thing",
            "name": "Educational Technology"
          }
        ]
      };

      // Add keywords if available
      if (data.keywords && Array.isArray(data.keywords) && data.keywords.length > 0) {
        blogPostSchema.keywords = data.keywords.join(", ");
      } else if (data.keywords && typeof data.keywords === 'string') {
        blogPostSchema.keywords = data.keywords;
      } else {
        // Fallback keywords
        blogPostSchema.keywords = "virtual laboratory, STEM education, science education technology";
      }

      schemas.push(blogPostSchema);

      // Add LearningResource schema for educational blog content
      const learningResourceSchema = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "name": data.title || "WhimsyLabs Educational Article",
        "description": data.description || "",
        "url": canonicalUrl,
        "author": {
          "@type": "Person",
          "name": "Marisa French",
          "url": "https://www.linkedin.com/in/drmarisafrench/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "WhimsyLabs",
          "url": `${this.baseUrl}/`
        },
        "datePublished": data.date || data.datePublished || new Date().toISOString().split('T')[0],
        "educationalLevel": "Secondary Education, Higher Education",
        "learningResourceType": "Article",
        "inLanguage": inLanguage,
        "isAccessibleForFree": true,
        "timeRequired": `PT${readingMinutes}M`,
        "educationalUse": t.educationalUse,
        "audience": {
          "@type": "EducationalAudience",
          "educationalRole": ["teacher", "student", "administrator"]
        },
        "about": [
          {
            "@type": "Thing",
            "name": "STEM Education"
          },
          {
            "@type": "Thing",
            "name": "Virtual Laboratory"
          },
          {
            "@type": "Thing",
            "name": "Educational Technology"
          }
        ],
        "teaches": "STEM education best practices and virtual laboratory technology",
        "assesses": "Understanding of modern educational technology and virtual learning environments"
      };
      schemas.push(learningResourceSchema);

      // Also add breadcrumb schema for blog posts
      const breadcrumbItems = [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${this.baseUrl}${language === 'en' ? '' : '/' + language}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${this.baseUrl}${language === 'en' ? '' : '/' + language}/blog/`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": data.title || "Blog Post",
          "item": canonicalUrl
        }
      ];

      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      };

      schemas.push(breadcrumbSchema);
    }

    return schemas.map(schema =>
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    ).join('\n    ');
  }

  /**
   * Generate complete metadata for a route
   * @param {string} route - The route path
   * @param {Object} dataOrHelmetContext - Either route data object or Helmet context from SSR
   * @param {Object} customMeta - Custom metadata (optional, for backwards compatibility)
   * @returns {Object} - Complete metadata object
   */
  generateCompleteMetadata(route, dataOrHelmetContext = null, customMeta = {}) {
    // Check if second parameter is helmet context (has .helmet property) or route data
    const isHelmetContext = dataOrHelmetContext && dataOrHelmetContext.helmet;
    const data = isHelmetContext ? customMeta : dataOrHelmetContext || {};
    const helmetContext = isHelmetContext ? dataOrHelmetContext : null;

    // If we have helmet context, use it; otherwise generate default metadata
    if (helmetContext && helmetContext.helmet) {
      const helmetMeta = this.extractHelmetMetadata(helmetContext);
      const blueskyScript = '<script type="module" src="https://cdn.jsdelivr.net/npm/bsky-embed/dist/bsky-embed.es.js" async></script>';
      return {
        title: helmetMeta.title,
        meta: helmetMeta.meta,
        link: helmetMeta.link,
        script: blueskyScript + '\n    ' + helmetMeta.script + '\n    ' + this.generateStructuredData(route, data),
        style: helmetMeta.style
      };
    }

    // Generate default metadata
    const basicMeta = this.generateBasicMetaTags(route, data);
    const ogMeta = this.generateOpenGraphTags(route, data);
    const twitterMeta = this.generateTwitterCardTags(route, data);
    const structuredData = this.generateStructuredData(route, data);
    const blueskyScript = '<script type="module" src="https://cdn.jsdelivr.net/npm/bsky-embed/dist/bsky-embed.es.js" async></script>';

    return {
      title: '',
      meta: basicMeta + ogMeta + twitterMeta,
      link: '',
      script: blueskyScript + '\n    ' + structuredData,
      style: ''
    };
  }

  /**
   * Inject metadata into HTML template
   * @param {string} htmlTemplate - Base HTML template
   * @param {Object} metadata - Metadata to inject
   * @returns {string} - HTML with injected metadata
   */
  injectMetadata(htmlTemplate, metadata) {
    let html = htmlTemplate;

    // Inject title (replace existing or add if missing)
    if (metadata.title) {
      if (html.includes('<title>')) {
        html = html.replace(/<title>.*?<\/title>/, metadata.title);
      } else {
        html = html.replace('</head>', `  ${metadata.title}\n  </head>`);
      }
    }

    // Inject meta tags
    if (metadata.meta) {
      html = html.replace('</head>', `  ${metadata.meta}\n  </head>`);
    }

    // Inject link tags
    if (metadata.link) {
      html = html.replace('</head>', `  ${metadata.link}\n  </head>`);
    }

    // Inject scripts
    if (metadata.script) {
      html = html.replace('</head>', `  ${metadata.script}\n  </head>`);
    }

    // Inject styles
    if (metadata.style) {
      html = html.replace('</head>', `  ${metadata.style}\n  </head>`);
    }

    return html;
  }
}

module.exports = MetadataInjector;
