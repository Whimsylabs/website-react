// Configure Babel to transpile ES6 modules
require('@babel/register')({
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    '@babel/preset-react'
  ],
  extensions: ['.js', '.jsx'],
  ignore: [/node_modules/]
});

const fs = require("fs-extra");
const path = require("path");
const React = require("react");
const ReactDOMServer = require("react-dom/server");

// Import our new React rendering utilities
const ComponentRenderer = require("./scripts/component-renderer");
const AssetExtractor = require("./scripts/asset-extractor");
const MetadataInjector = require("./scripts/metadata-injector");
const { getGrantMetadata } = require("./src/data/grantMetadata");
// Per-post language allowlist (keyed by slug). Region-specific posts are only
// published in the listed languages (build codes: en, es, fr, de, jp); other
// languages get a redirect stub to the English URL.
const blogPostLanguageRestrictions = require("./src/i18n/blogPostLanguageRestrictions.json");
// Static routes published in English only (no translated copy exists).
const englishOnlyRoutes = require("./src/i18n/englishOnlyRoutes.json");
// Post ID <-> slug mapping. Single source of truth: src/i18n/blogPostSlugs.json
const blogPostSlugs = require("./src/i18n/blogPostSlugs.json");
const blogSlugToPostId = Object.fromEntries(
  Object.entries(blogPostSlugs).map(([id, slug]) => [slug, id])
);

// Initialize rendering utilities
const componentRenderer = new ComponentRenderer();
const assetExtractor = new AssetExtractor("./build");
const metadataInjector = new MetadataInjector();

// Previews and individual pages must use the same localised article.
function loadArticle(postId, language) {
  let postModule;
  // Map language codes: config uses 'jp', translation files use 'ja'
  const langCode = language === 'jp' ? 'ja' : language;

  // Try to load translated content first, fall back to English
  try {
    if (language !== 'en') {
      postModule = require(`./src/i18n/blog/${postId}/${langCode}.js`);
    }
  } catch (e) {
    // Distinguish a genuinely missing translation (expected, fall back to
    // English) from a translation file that EXISTS but failed to load (a real
    // bug, e.g. a missing `import React`). The latter must be loud, otherwise
    // the page silently ships English content under a translated URL.
    if (e.code === 'MODULE_NOT_FOUND') {
      console.warn(`⚠️ No ${langCode} translation for ${postId}, using English fallback`);
    } else {
      console.error(`❌ ${langCode} translation for ${postId} FAILED TO LOAD, serving ENGLISH instead: ${e.message.split('\n')[0]}`);
    }
  }

  // Fall back to English if no translation
  if (!postModule || !postModule.content) {
    const postNum = postId.replace('post', '');
    postModule = require(`./src/Components/blog/Post${postNum}.js`);
  }
  return postModule;
}

// Configuration
const config = {
  srcDir: "./src",
  buildDir: "./build",
  distDir: "./build", // Generate static files to build directory to match GitHub Pages deployment
  publicDir: "./public",
  siteUrl: "https://whimsylabs.ai",
  // Set to ['en'] to build only English, or add/remove languages as needed
  supportedLanguages: process.env.BUILD_LANGUAGES ?
    process.env.BUILD_LANGUAGES.split(',') :
    ['en', 'es', 'fr', 'de', 'jp'],
  defaultLanguage: 'en'
};

// Our /jp/ URL prefix carries language "ja" — hreflang and <html lang> need the ISO 639-1 code
const toHreflangCode = (lang) => (lang === 'jp' ? 'ja' : lang);

// Import translations for metadata
const studentCopy = require("./src/i18n/students.json");
const cookieCopy = require("./src/i18n/cookieBanner.json");
const learningPageMetadata = require("./src/i18n/learningPageMetadata");
const { translations } = require('./src/i18n/translations.js');

// Page metadata for SEO (multilingual)
const getPageMetadata = (lang = 'en') => ({
  ...learningPageMetadata(lang),
  "/": {
    title: translations[lang]?.landingDemo?.title || "WhimsyLabs: The Practical Solution for Science | Virtual Lab Software",
    description: translations[lang]?.landingDemo?.description || "Experience WhimsyLabs' physics-first virtual lab engine with AI-driven assessment. Build true muscle memory while saving teachers hours of grading time.",
    keywords: "virtual lab software, physics simulation, AI assessment, STEM education, science lab software, VR education, unlimited practicals",
  },
  "/blog": {
    title: translations[lang]?.blog?.title || "WhimsyLabs Blog - Virtual Laboratory Innovations & STEM Education",
    description: translations[lang]?.blog?.description || "Stay updated with WhimsyLabs' latest developments in virtual laboratory technology, teaching strategies, and STEM education resources for educators.",
    keywords: "virtual laboratory technology, STEM education resources, science teaching tools, online lab teaching",
  },
  "/students": { title: studentCopy[lang].title, description: studentCopy[lang].description },
  "/educators": {
    title: translations[lang]?.services?.title || "WhimsyLabs Services - Custom Virtual Lab Solutions for Education",
    description: translations[lang]?.services?.description || "Discover WhimsyLabs' customizable virtual lab solutions for enhancing science education through AI-driven simulations, remote learning, and interactive experiments.",
    keywords: "custom virtual labs, educational simulations, STEM lab development, virtual lab consulting",
  },
  "/features": {
    title: translations[lang]?.features?.title || "WhimsyLabs Features - Cutting-Edge Virtual Laboratory Technology",
    description: translations[lang]?.features?.description || "Explore WhimsyLabs' powerful features including realistic physics simulations, AI-driven assessment, cross-platform accessibility, and immersive STEM experiments.",
    keywords: "virtual lab features, physics simulations, AI assessment, cross-platform labs",
  },
  "/faq": {
    title: translations[lang]?.faq?.title || "Frequently Asked Questions | WhimsyLabs Virtual Lab Software",
    description: translations[lang]?.faq?.description || "Get answers to common questions about WhimsyLabs virtual lab software, online lab simulations, and how our STEM virtual labs help students and educators.",
    keywords: "virtual lab FAQ, lab software questions, STEM education help",
  },
  "/bett": require("./src/i18n/bettTour.json")[lang].meta,
  "/bett-2026": {
    title: translations[lang]?.bett?.title || "WhimsyLabs at BETT | Virtual Science Labs",
    description: translations[lang]?.bett?.description || "WhimsyLabs was featured in Tech & Learning’s Best of BETT 2026 and won the 2025 Kids Judge Bett award for Best Science Lab (Start Up).",
    keywords: "Tech & Learning Best of BETT 2026, Kids Judge Bett, virtual science lab, science education technology",
  },
  "/grants": getGrantMetadata("/grants", lang),
  "/grants/royal-society": getGrantMetadata("/grants/royal-society", lang),
  "/grants/science-community": getGrantMetadata("/grants/science-community", lang),
  "/grants/british-science-week": getGrantMetadata("/grants/british-science-week", lang),
  "/grants/armourers": getGrantMetadata("/grants/armourers", lang),
  "/grants/uk-school-funding": getGrantMetadata("/grants/uk-school-funding", lang),
  "/grants/us-education": getGrantMetadata("/grants/us-education", lang),
  "/grants/japan-education": getGrantMetadata("/grants/japan-education", lang),
  "/grants/erasmus-plus": getGrantMetadata("/grants/erasmus-plus", lang),
  "/grants/inclusive-mainstream-fund": getGrantMetadata("/grants/inclusive-mainstream-fund", lang),
  "/contact": {
    title: translations[lang]?.contact?.title || "Contact Us | WhimsyLabs Virtual Lab Software",
    description: translations[lang]?.contact?.description || "Get in touch with WhimsyLabs to request a trial for your school or ask questions about our virtual lab software for STEM education.",
    keywords: "contact WhimsyLabs, virtual lab trial, STEM education contact",
  },
  "/privacy": {
    title: translations[lang]?.privacy?.title || "Privacy Policy | WhimsyLabs Virtual Lab Software",
    description: translations[lang]?.privacy?.description || "Read WhimsyLabs privacy policy to understand how we collect, use, and protect your data when using our virtual laboratory software for STEM education.",
    keywords: "WhimsyLabs privacy policy, data protection, virtual lab privacy, educational software privacy",
  },
  "/industrial": {
    // English-only route (see src/i18n/englishOnlyRoutes.json): no translation lookup.
    title: "SafeLab by WhimsyLabs | Industrial Safety Training",
    description: "SafeLab is a UK pilot for process operators and lab technicians. Rehearse safety and quality procedures on desktop or in VR, then review the session with a supervisor.",
    keywords: "industrial safety training simulation, COSHH training, spill response training, VR safety training, process operator training, lab technician training, competency assessment",
  },
  "/industrial-v2": {
    // Internal design concept, English-only, noindex. Delete this block, the
    // routeComponentMap entry and the englishOnlyRoutes entry to remove v2.
    title: "Industrial Safety Training Simulation (Preview) | WhimsyLabs",
    description: "Preview of the redesigned SafeLab page: simulation training for process and lab staff covering COSHH handling, spill response and quality procedures, on standard PCs or VR.",
    keywords: "",
  },
  "/data-security": {
    title: translations[lang]?.dataSecurity?.title || "Student Data Security | WhimsyLabs Virtual Lab Software",
    description: translations[lang]?.dataSecurity?.description || "Find out how WhimsyLabs handles student data, what schools can review and who to contact with security questions.",
    keywords: "student data privacy, EdTech security, virtual lab data protection, school data security",
  },
  "/chemistry": {
    title: translations[lang]?.chemistry?.title || "Virtual Chemistry Lab | Interactive Chemistry Simulations | WhimsyLabs",
    description: translations[lang]?.chemistry?.description || "Explore interactive virtual chemistry experiments with realistic simulations. Safe, unlimited practice for titrations, reactions, and molecular chemistry.",
    keywords: "virtual chemistry lab, chemistry simulations, online chemistry experiments, titration simulation, molecular modelling, GCSE chemistry, A-level chemistry",
  },
  "/biology": {
    title: translations[lang]?.biology?.title || "Virtual Biology Lab | Interactive Biology Simulations | WhimsyLabs",
    description: translations[lang]?.biology?.description || "Explore interactive virtual biology experiments with realistic simulations. Dissections, microscopy, and cellular biology without ethical concerns.",
    keywords: "virtual biology lab, biology simulations, online biology experiments, virtual dissection, microscopy simulation, GCSE biology, A-level biology",
  },
  "/physics": {
    title: translations[lang]?.physics?.title || "Virtual Physics Lab | Interactive Physics Simulations | WhimsyLabs",
    description: translations[lang]?.physics?.description || "Explore interactive virtual physics experiments with realistic simulations. Mechanics, electricity, waves, and more with real-time data collection.",
    keywords: "virtual physics lab, physics simulations, online physics experiments, circuit simulation, mechanics simulation, GCSE physics, A-level physics",
  },
  "/ai-assessment": {
    title: translations[lang]?.aiAssessment?.title || "AI Assessment of Practical Science Skills | WhimsyLabs",
    description: translations[lang]?.aiAssessment?.description || "Review how WhimsyLabs assesses pupils’ technique and equipment choices. Replay a practical and see how a question can follow from the pupil’s own actions.",
    keywords: "Practical assessment, process-based assessment, teacher review, practical skills assessment, science lab grading, AI assessment schools",
  },
  "/choose-virtual-lab": {
    title: translations[lang]?.chooseVirtualLab?.title || "How to Choose Virtual Lab Software: A Buyer's Guide",
    description: translations[lang]?.chooseVirtualLab?.description || "Try a titration in your browser, then see how to check for pupil freedom, teacher replays and practical marking in a school trial.",
    keywords: "choose virtual lab software, virtual lab comparison, best virtual lab software, virtual lab buyer's guide, Labster alternatives, virtual lab checklist",
  },
  "/send": {
    title: translations[lang]?.sendScience?.title || "Accessible Science Practicals for SEND | WhimsyLabs",
    description: translations[lang]?.sendScience?.description || "Virtual labs built for SEND: control remapping, text-to-speech, self-paced practicals, and evidence for the 2026 SEND White Paper.",
    keywords: "SEND science practicals, accessible virtual labs, SEND white paper 2026, inclusive science education, SEND lab access, special educational needs science",
  },
  // "/landing-demo" is now the homepage at "/"
});

// Route to component mapping
const routeComponentMap = {
  "/": "LandingDemo",
  "/blog": "Blog",
  "/students": "StudentsPage",
  "/experiment-builder": "ExperimentBuilderPage",
  "/practical-skills-assessment": "PracticalSkillsAssessmentPage",
  "/gcse-required-practicals": "GCSERequiredPracticalsPage",
  "/school-pricing": "SchoolPricingPage",
  "/school-trial": "SchoolTrialPage",
  "/free-virtual-labs": "FreeLabsPage",
  "/ai-grading": "GradingPage",
  "/students/water-displacement": "WaterDisplacementPage",
  "/students/circuits": "CircuitsChallengePage",
  "/students/titration": "TitrationChallengePage",
  "/students/microscopy": "MicroscopyChallengePage",
  "/educators": "Services",
  "/features": "Features",
  "/faq": "FAQPage",
  "/contact": "ContactPage",
  "/privacy": "PrivacyPage",
  "/data-security": "DataSecurityPage",
  "/industrial": "IndustrialPage",
  "/industrial-v2": "IndustrialPageV2",
  "/bett": "BettTourPage",
  "/bett-2026": "BettPage",
  "/grants": "GrantsPage",
  "/grants/royal-society": "RoyalSocietyGrantPage",
  "/grants/science-community": "ScienceCommunityGrantPage",
  "/grants/british-science-week": "BritishScienceWeekGrantPage",
  "/grants/japan-education": "JapanEducationGrantPage",
  "/grants/erasmus-plus": "ErasmusGrantPage",
  "/grants/armourers": "ArmourersGrantPage",
  "/grants/uk-school-funding": "UKSchoolFundingGrantPage",
  "/grants/us-education": "USGrantsPage",
  "/grants/inclusive-mainstream-fund": "InclusiveMainstreamFundGrantPage",
  "/chemistry": "ChemistryPage",
  "/biology": "BiologyPage",
  "/physics": "PhysicsPage",
  "/ai-assessment": "AIAssessmentPage",
  "/choose-virtual-lab": "ChooseVirtualLabPage",
  "/send": "SendSciencePage",
  // "/landing-demo": "LandingDemo", // Now the homepage
  // "/ignite-pitch": "IgnitePitchDeck", // Disabled
};

// Dynamic route patterns
const dynamicRoutes = {
  "/blog/:slug": "BlogPost",
};

/**
 * Get the React component for a given route
 * @param {string} route - The route path
 * @returns {React.Component} - The React component for the route
 */
function getComponentForRoute(route) {
  // Remove language prefix to get the base route
  const baseRoute = route.replace(/^\/[a-z]{2}(?=\/|$)/, '') || '/';
  
  // Handle exact matches first
  if (routeComponentMap[baseRoute]) {
    return ReactComponents[routeComponentMap[baseRoute]];
  }

  // Handle dynamic routes
  if (baseRoute.startsWith("/blog/") && baseRoute !== "/blog") {
    return ReactComponents.BlogPost;
  }

  // Default fallback
  return ReactComponents.MainContent;
}

/**
 * Generate routes automatically from blog posts and static routes
 * @returns {Array} - Array of route configurations
 */
async function generateRouteConfigs() {
  const routes = [];

  // Generate routes for each language
  for (const lang of config.supportedLanguages) {
    const pageMetadata = getPageMetadata(lang);
    const langPrefix = lang === config.defaultLanguage ? '' : `/${lang}`;

    // Add static routes for this language
    Object.keys(routeComponentMap).forEach((path) => {
      // English-only routes (e.g. the UK industrial pilot page) are not built
      // per-language: no translated copy exists, so emitting /es/... etc. would
      // ship duplicate English content under a translated URL.
      if (lang !== config.defaultLanguage && englishOnlyRoutes.includes(path)) return;

      const componentName = routeComponentMap[path];
      const localizedPath = `${langPrefix}${path}`;
      const metadata = pageMetadata[path] || {};

      routes.push({
        path: localizedPath,
        component: componentName,
        metadata,
        template: "page",
        language: lang,
      });
    });

    // Add dynamic blog post routes for this language
    try {
      const posts = await getBlogPosts(lang);
      posts.forEach((post) => {
        const localizedPath = `${langPrefix}/blog/${post.id}`;
        
        routes.push({
          path: localizedPath,
          component: "BlogPost",
          metadata: {
            title: post.title,
            description: post.description || post.excerpt || "Read more on WhimsyLabs Blog",
            keywords: post.keywords || "virtual lab, STEM education, science",
          },
          template: "blog-post",
          data: {
            ...post,
            slug: post.id, // Pass the slug for the BlogPost component
          },
          language: lang,
        });
      });
    } catch (error) {
      console.warn(`⚠️ Could not generate blog post routes for language ${lang}:`, error.message);
    }
  }

  return routes;
}

// Load React components
let ReactComponents = {};

async function loadReactComponents() {
  console.log("🔄 Loading React components individually...");

  try {
    // Load each component directly
    ReactComponents.MainContent =
      require("./src/Components/MainContent.js").default;
    console.log("✅ Loaded MainContent");

    ReactComponents.Blog = require("./src/Components/Blog.js").default;
    console.log("✅ Loaded Blog");

    const studentPages = require("./src/Components/StudentsPage.js");
    const schoolPages = require("./src/Components/SchoolGuidePage.js");
    ReactComponents.StudentsPage = studentPages.default;
    for (const path of Object.keys(learningPageMetadata("en"))) {
      const name = routeComponentMap[path];
      ReactComponents[name] = path.startsWith("/students/") ? studentPages[name] : schoolPages[name];
    }
    ReactComponents.Services = require("./src/Components/Services.js").default;
    console.log("✅ Loaded Services");

    ReactComponents.Features =
      require("./src/Components/FeaturesPage.js").default;
    console.log("✅ Loaded Features");

    ReactComponents.FAQPage = require("./src/Components/FAQPage.js").default;
    console.log("✅ Loaded FAQPage");

    ReactComponents.ContactPage =
      require("./src/Components/ContactPage.js").default;
    console.log("✅ Loaded ContactPage");

    ReactComponents.PrivacyPage =
      require("./src/Components/PrivacyPage.js").default;
    console.log("✅ Loaded PrivacyPage");

    ReactComponents.DataSecurityPage =
      require("./src/Components/DataSecurityPage.js").default;
    console.log("✅ Loaded DataSecurityPage");

    ReactComponents.IndustrialPage =
      require("./src/Components/IndustrialPage.js").default;
    console.log("✅ Loaded IndustrialPage");

    // v2 design concept, served alongside v1 at /industrial-v2 for comparison.
    // Remove this require together with the two entries above and the
    // englishOnlyRoutes / metadata-injector entries to drop v2 entirely.
    ReactComponents.IndustrialPageV2 =
      require("./src/Components/IndustrialPageV2.js").default;
    console.log("✅ Loaded IndustrialPageV2");

    ReactComponents.BettTourPage = require("./src/Components/BettTourPage.js").default;
    ReactComponents.BettPage = require("./src/Components/BettPage.js").default;
    console.log("✅ Loaded BettPage");

    ReactComponents.GrantsPage = require("./src/Components/GrantsPage.js").default;
    console.log("✅ Loaded GrantsPage");

    ReactComponents.RoyalSocietyGrantPage = require("./src/Components/RoyalSocietyGrantPage.js").default;
    console.log("✅ Loaded RoyalSocietyGrantPage");


    ReactComponents.ScienceCommunityGrantPage = require("./src/Components/ScienceCommunityGrantPage.js").default;
    console.log("✅ Loaded ScienceCommunityGrantPage");


    ReactComponents.BritishScienceWeekGrantPage = require("./src/Components/BritishScienceWeekGrantPage.js").default;
    console.log("✅ Loaded BritishScienceWeekGrantPage");

    ReactComponents.JapanEducationGrantPage = require("./src/Components/JapanEducationGrantPage.js").default;
    console.log("✅ Loaded JapanEducationGrantPage");

    ReactComponents.ErasmusGrantPage = require("./src/Components/ErasmusGrantPage.js").default;
    console.log("✅ Loaded ErasmusGrantPage");
    ReactComponents.ArmourersGrantPage = require("./src/Components/ArmourersGrantPage.js").default;
    console.log("✅ Loaded ArmourersGrantPage");
    ReactComponents.UKSchoolFundingGrantPage = require("./src/Components/UKSchoolFundingGrantPage.js").default;
    console.log("✅ Loaded UKSchoolFundingGrantPage");
    ReactComponents.USGrantsPage = require("./src/Components/USGrantsPage.js").default;
    console.log("✅ Loaded USGrantsPage");
    ReactComponents.InclusiveMainstreamFundGrantPage = require("./src/Components/InclusiveMainstreamFundGrantPage.js").default;
    console.log("✅ Loaded InclusiveMainstreamFundGrantPage");

    ReactComponents.ChemistryPage = require("./src/Components/ChemistryPage.js").default;
    console.log("✅ Loaded ChemistryPage");
    ReactComponents.BiologyPage = require("./src/Components/BiologyPage.js").default;
    console.log("✅ Loaded BiologyPage");
    ReactComponents.PhysicsPage = require("./src/Components/PhysicsPage.js").default;
    console.log("✅ Loaded PhysicsPage");
    ReactComponents.AIAssessmentPage = require("./src/Components/AIAssessmentPage.js").default;
    console.log("✅ Loaded AIAssessmentPage");
    ReactComponents.ChooseVirtualLabPage = require("./src/Components/ChooseVirtualLabPage.js").default;
    console.log("✅ Loaded ChooseVirtualLabPage");
    ReactComponents.SendSciencePage = require("./src/Components/SendSciencePage.js").default;
    console.log("✅ Loaded SendSciencePage");

    ReactComponents.LandingDemo = require("./src/Components/LandingDemo.js").default;
    console.log("✅ Loaded LandingDemo");

    ReactComponents.BlogPost = require("./src/Components/BlogPost.js").default;
    console.log("✅ Loaded BlogPost");

    // ReactComponents.IgnitePitchDeck = require("./src/Components/IgnitePitchDeck.js").default;
    // console.log("✅ Loaded IgnitePitchDeck"); // Disabled
  } catch (error) {
    console.error("❌ Error loading React components:", error);
    throw error;
  }
}

// Clean and create public directory (but preserve existing public assets)
async function setupDist() {
  try {
    // Only clean generated files, not the entire public directory
    const filesToClean = [
      `${config.distDir}/blog`,
      `${config.distDir}/educators`,
      `${config.distDir}/features`,
      `${config.distDir}/faq`,
      `${config.distDir}/contact`,
      // Don't clean static folder - we need the JS/CSS files
      `${config.distDir}/sitemap.xml`,
      `${config.distDir}/robots.txt`,
      // Note: 404.html may not exist, so we'll check before cleaning
    ];

    for (const file of filesToClean) {
      try {
        if (await fs.pathExists(file)) {
          await fs.remove(file);
          console.log(`🗑️ Removed ${file}`);
        }
      } catch (removeError) {
        console.warn(`⚠️ Could not remove ${file}:`, removeError.message);
      }
    }

    await fs.ensureDir(config.distDir);
    console.log("✅ Cleaned generated files in build directory");
  } catch (error) {
    console.warn(
      "⚠️ Could not clean build directory, creating new one:",
      error.message
    );
    await fs.ensureDir(config.distDir);
  }
}

// Copy static assets (optimized to avoid duplication)
async function copyAssets() {
  try {
    // Ensure dist directory exists
    await fs.ensureDir(config.distDir);
    
    // Copy React build static files (CSS/JS)
    const reactStaticDir = `${config.buildDir}/static`;
    const destStaticDir = `${config.distDir}/static`;

    if (path.resolve(reactStaticDir) === path.resolve(destStaticDir)) {
      // distDir is the same as buildDir, so the files are already in place;
      // fs.copy rejects self-copies with "Source and destination must not be the same"
      console.log("✅ React build static files already in place (distDir same as buildDir)");
    } else if (await fs.pathExists(reactStaticDir)) {
      await fs.ensureDir(destStaticDir);
      await fs.copy(reactStaticDir, destStaticDir, { overwrite: true });
      console.log("✅ Copied React build static files");
    } else {
      console.warn("⚠️ React build static files not found - run 'npm run build-spa' first");
    }

    // Since distDir is the same as buildDir, we don't need to copy public assets
    // They're already in the right place from the React build
    console.log("✅ Public assets already in place (distDir same as buildDir)");

    // IndexNow key file is automatically copied from public directory

  } catch (error) {
    console.error("❌ Error copying assets:", error.message);
  }
}

// Convert React blog posts to markdown for processing
async function convertBlogPosts() {
  const blogDir = "./src/Components/blog";
  const outputDir = "./content/blog";

  try {
    await fs.ensureDir(outputDir);

    // Mock require.context for blog posts
    const mockContext = (directory, useSubdirectories, regExp) => {
      console.log(
        `Mock require.context called with: ${directory} ${useSubdirectories} ${regExp}`
      );
      const keys = ["./post1.js", "./post2.js", "./post3.js"];
      const mockFn = (key) => {
        console.log(`Mock context function called with key: ${key}`);
        return {}; // Return empty object for now
      };
      mockFn.keys = () => keys;
      return mockFn;
    };

    // Set up require.context mock
    if (typeof require !== "undefined" && !require.context) {
      require.context = mockContext;
    }

    console.log("✅ Converted blog posts to markdown");
  } catch (error) {
    console.warn("⚠️ Could not convert blog posts:", error.message);
  }
}

// Get blog posts from the components (language-aware)
async function getBlogPosts(language = 'en') {
  const posts = [];

  try {
    // Import the generated blog data
    const blogData = require('./src/i18n/blogData.generated.js');

    // Map language codes: 'jp' -> 'ja' (config uses 'jp', translation files use 'ja')
    const blogLang = language === 'jp' ? 'ja' : language;

    // Get translated blog posts for the specified language
    const translatedPosts = blogData[blogLang] || blogData['en'];
    
    // Import English blog post components for fallback metadata
    const Post1 = require("./src/Components/blog/Post1.js");
    const Post2 = require("./src/Components/blog/Post2.js");
    const Post3 = require("./src/Components/blog/Post3.js");
    const Post4 = require("./src/Components/blog/Post4.js");
    const Post5 = require("./src/Components/blog/Post5.js");
    const Post6 = require("./src/Components/blog/Post6.js");
    const Post7 = require("./src/Components/blog/Post7.js");
    const Post8 = require("./src/Components/blog/Post8.js");
    const Post9 = require("./src/Components/blog/Post9.js");
    const Post10 = require("./src/Components/blog/Post10.js");
    const Post11 = require("./src/Components/blog/Post11.js");
    const Post12 = require("./src/Components/blog/Post12.js");
    const Post13 = require("./src/Components/blog/Post13.js");
    const Post14 = require("./src/Components/blog/Post14.js");
    const Post15 = require("./src/Components/blog/Post15.js");
    const Post16 = require("./src/Components/blog/Post16.js");
    const Post17 = require("./src/Components/blog/Post17.js");
    const Post18 = require("./src/Components/blog/Post18.js");
    const Post19 = require("./src/Components/blog/Post19.js");
    const Post20 = require("./src/Components/blog/Post20.js");
    const Post21 = require("./src/Components/blog/Post21.js");
    const Post22 = require("./src/Components/blog/Post22.js");
    const Post23 = require("./src/Components/blog/Post23.js");
    const Post24 = require("./src/Components/blog/Post24.js");
    const Post25 = require("./src/Components/blog/Post25.js");
    const Post26 = require("./src/Components/blog/Post26.js");
    const Post27 = require("./src/Components/blog/Post27.js");
    const Post28 = require("./src/Components/blog/Post28.js");
    const Post29 = require("./src/Components/blog/Post29.js");
    const Post30 = require("./src/Components/blog/Post30.js");
    const Post31 = require("./src/Components/blog/Post31.js");
    const Post32 = require("./src/Components/blog/Post32.js");
    const Post33 = require("./src/Components/blog/Post33.js");
    const Post34 = require("./src/Components/blog/Post34.js");
    const Post38 = require("./src/Components/blog/Post38.js");
    const Post56 = require("./src/Components/blog/Post56.js");
    const Post57 = require("./src/Components/blog/Post57.js");
    const Post58 = require("./src/Components/blog/Post58.js");
    const Post59 = require("./src/Components/blog/Post59.js");

    const fallbackPosts = [Post1, Post2, Post3, Post4, Post5, Post6, Post7, Post8, Post9, Post10, Post11, Post12, Post13, Post14, Post15, Post16, Post17, Post18, Post19, Post20, Post21, Post22, Post23, Post24, Post25, Post26, Post27, Post28, Post29, Post30, Post31, Post32, Post33, Post34, Post38, Post56, Post57, Post58, Post59];
    
    // Build the blog posts array with translated content
    for (const translatedPost of translatedPosts) {
      posts.push({
        id: translatedPost.slug, // Use the slug as ID for URL generation
        title: translatedPost.title,
        date: translatedPost.date,
        dateModified: translatedPost.dateModified,
        description: translatedPost.description,
        keywords: translatedPost.keywords,
        content: null, // Content will be loaded by the BlogPost component
        path: `/blog/${translatedPost.slug}`,
        language: language,
        hasFullTranslation: translatedPost.hasFullTranslation
      });
    }

    return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.warn(`⚠️ Could not load blog posts for language ${language}:`, error.message);
    
    // Fallback to English blog post components
    try {
      const Post1 = require("./src/Components/blog/Post1.js");
      const Post2 = require("./src/Components/blog/Post2.js");
      const Post3 = require("./src/Components/blog/Post3.js");
      const Post4 = require("./src/Components/blog/Post4.js");
      const Post5 = require("./src/Components/blog/Post5.js");
      const Post6 = require("./src/Components/blog/Post6.js");
      const Post7 = require("./src/Components/blog/Post7.js");
      const Post8 = require("./src/Components/blog/Post8.js");
      const Post9 = require("./src/Components/blog/Post9.js");
      const Post10 = require("./src/Components/blog/Post10.js");
      const Post11 = require("./src/Components/blog/Post11.js");
      const Post12 = require("./src/Components/blog/Post12.js");
      const Post13 = require("./src/Components/blog/Post13.js");
      const Post14 = require("./src/Components/blog/Post14.js");
      const Post15 = require("./src/Components/blog/Post15.js");
      const Post16 = require("./src/Components/blog/Post16.js");
      const Post17 = require("./src/Components/blog/Post17.js");
      const Post18 = require("./src/Components/blog/Post18.js");
      const Post19 = require("./src/Components/blog/Post19.js");
      const Post20 = require("./src/Components/blog/Post20.js");
      const Post21 = require("./src/Components/blog/Post21.js");
      const Post22 = require("./src/Components/blog/Post22.js");
      const Post23 = require("./src/Components/blog/Post23.js");
      const Post24 = require("./src/Components/blog/Post24.js");
      const Post25 = require("./src/Components/blog/Post25.js");
      const Post26 = require("./src/Components/blog/Post26.js");
      const Post27 = require("./src/Components/blog/Post27.js");
      const Post28 = require("./src/Components/blog/Post28.js");
      const Post29 = require("./src/Components/blog/Post29.js");
      const Post30 = require("./src/Components/blog/Post30.js");
      const Post31 = require("./src/Components/blog/Post31.js");
      const Post32 = require("./src/Components/blog/Post32.js");
      const Post33 = require("./src/Components/blog/Post33.js");
      const Post34 = require("./src/Components/blog/Post34.js");
      const Post38 = require("./src/Components/blog/Post38.js");
      const Post56 = require("./src/Components/blog/Post56.js");
      const Post57 = require("./src/Components/blog/Post57.js");
      const Post58 = require("./src/Components/blog/Post58.js");
      const Post59 = require("./src/Components/blog/Post59.js");

      const fallbackPosts = [
        {
          id: Post1.slug,
          title: Post1.title,
          date: Post1.date,
          description: Post1.description,
          content: Post1.content,
          path: `/blog/${Post1.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post2.slug,
          title: Post2.title,
          date: Post2.date,
          description: Post2.description,
          content: Post2.content,
          path: `/blog/${Post2.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post3.slug,
          title: Post3.title,
          date: Post3.date,
          description: Post3.description,
          content: Post3.content,
          path: `/blog/${Post3.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post4.slug,
          title: Post4.title,
          date: Post4.date,
          description: Post4.description,
          content: Post4.content,
          path: `/blog/${Post4.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post5.slug,
          title: Post5.title,
          date: Post5.date,
          description: Post5.description,
          content: Post5.content,
          path: `/blog/${Post5.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post6.slug,
          title: Post6.title,
          date: Post6.date,
          description: Post6.description,
          content: Post6.content,
          path: `/blog/${Post6.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post7.slug,
          title: Post7.title,
          date: Post7.date,
          description: Post7.description,
          content: Post7.content,
          path: `/blog/${Post7.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post8.slug,
          title: Post8.title,
          date: Post8.date,
          description: Post8.description,
          content: Post8.content,
          path: `/blog/${Post8.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post9.slug,
          title: Post9.title,
          date: Post9.date,
          description: Post9.description,
          content: Post9.content,
          path: `/blog/${Post9.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post10.slug,
          title: Post10.title,
          date: Post10.date,
          description: Post10.description,
          content: Post10.content,
          path: `/blog/${Post10.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post11.slug,
          title: Post11.title,
          date: Post11.date,
          description: Post11.description,
          content: Post11.content,
          path: `/blog/${Post11.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post12.slug,
          title: Post12.title,
          date: Post12.date,
          description: Post12.description,
          content: Post12.content,
          path: `/blog/${Post12.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post13.slug,
          title: Post13.title,
          date: Post13.date,
          description: Post13.description,
          content: Post13.content,
          path: `/blog/${Post13.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post14.slug,
          title: Post14.title,
          date: Post14.date,
          description: Post14.description,
          content: Post14.content,
          path: `/blog/${Post14.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post15.slug,
          title: Post15.title,
          date: Post15.date,
          description: Post15.description,
          content: Post15.content,
          path: `/blog/${Post15.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post16.slug,
          title: Post16.title,
          date: Post16.date,
          description: Post16.description,
          content: Post16.content,
          path: `/blog/${Post16.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post17.slug,
          title: Post17.title,
          date: Post17.date,
          description: Post17.description,
          content: Post17.content,
          path: `/blog/${Post17.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post18.slug,
          title: Post18.title,
          date: Post18.date,
          description: Post18.description,
          content: Post18.content,
          path: `/blog/${Post18.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post19.slug,
          title: Post19.title,
          date: Post19.date,
          description: Post19.description,
          content: Post19.content,
          path: `/blog/${Post19.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post20.slug,
          title: Post20.title,
          date: Post20.date,
          description: Post20.description,
          content: Post20.content,
          path: `/blog/${Post20.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post21.slug,
          title: Post21.title,
          date: Post21.date,
          description: Post21.description,
          content: Post21.content,
          path: `/blog/${Post21.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post22.slug,
          title: Post22.title,
          date: Post22.date,
          description: Post22.description,
          content: Post22.content,
          path: `/blog/${Post22.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post23.slug,
          title: Post23.title,
          date: Post23.date,
          description: Post23.description,
          content: Post23.content,
          path: `/blog/${Post23.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post24.slug,
          title: Post24.title,
          date: Post24.date,
          description: Post24.description,
          content: Post24.content,
          path: `/blog/${Post24.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post25.slug,
          title: Post25.title,
          date: Post25.date,
          description: Post25.description,
          content: Post25.content,
          path: `/blog/${Post25.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post26.slug,
          title: Post26.title,
          date: Post26.date,
          description: Post26.description,
          content: Post26.content,
          path: `/blog/${Post26.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post27.slug,
          title: Post27.title,
          date: Post27.date,
          description: Post27.description,
          content: Post27.content,
          path: `/blog/${Post27.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post28.slug,
          title: Post28.title,
          date: Post28.date,
          description: Post28.description,
          content: Post28.content,
          path: `/blog/${Post28.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post29.slug,
          title: Post29.title,
          date: Post29.date,
          description: Post29.description,
          content: Post29.content,
          path: `/blog/${Post29.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post30.slug,
          title: Post30.title,
          date: Post30.date,
          description: Post30.description,
          content: Post30.content,
          path: `/blog/${Post30.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post31.slug,
          title: Post31.title,
          date: Post31.date,
          description: Post31.description,
          content: Post31.content,
          path: `/blog/${Post31.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post32.slug,
          title: Post32.title,
          date: Post32.date,
          description: Post32.description,
          content: Post32.content,
          path: `/blog/${Post32.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post33.slug,
          title: Post33.title,
          date: Post33.date,
          description: Post33.description,
          content: Post33.content,
          path: `/blog/${Post33.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post34.slug,
          title: Post34.title,
          date: Post34.date,
          description: Post34.description,
          content: Post34.content,
          path: `/blog/${Post34.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        {
          id: Post38.slug,
          title: Post38.title,
          date: Post38.date,
          description: Post38.description,
          content: Post38.content,
          path: `/blog/${Post38.slug}`,
          language: 'en',
          hasFullTranslation: true
        },
        ...[Post56, Post57, Post58, Post59].map(post => ({
          ...post,
          id: post.slug,
          path: `/blog/${post.slug}`,
          language: 'en',
          hasFullTranslation: true
        }))
      ];

      return fallbackPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (fallbackError) {
      console.error("❌ Could not load fallback blog posts:", fallbackError.message);
      return [];
    }
  }
}

/* ---------------------------------------------------------------------------
 * Helmet head collection
 *
 * Pages are server-rendered inside a HelmetProvider (scripts/component-renderer.js),
 * but the collected Helmet output used to be thrown away. Anything a component
 * declared in <Helmet> - robots meta, stylesheet links, JSON-LD, extra OG tags -
 * worked under `npm start` and silently vanished from the static build. The
 * helpers below merge that output into the head alongside scripts/metadata-injector.js.
 *
 * PRECEDENCE. The injector is authoritative for the small set of tags it curates
 * per route in its own translated metadata table; Helmet is authoritative for
 * everything else, and either side fills a gap the other leaves. Two concrete
 * reasons the curated set is NOT ceded to Helmet:
 *
 *   - Components hardcode English. Blog.js declares an English <title> while the
 *     injector ships a translated one, so letting Helmet win would replace the
 *     localised title on /es/blog/, /fr/blog/, /de/blog/ and /jp/blog/ with English.
 *   - Components duplicate each other. IndustrialPageV2's Helmet title is
 *     byte-identical to the title /industrial/ already ships, so letting Helmet
 *     win would put the same <title> on two live pages.
 *
 * Canonical stays with the injector for a third reason: it is emitted as one
 * consistent cluster with the hreflang alternates (generateCanonicalAndHreflangTags),
 * and replacing only the canonical half would desynchronise the pair.
 * ------------------------------------------------------------------------- */

// Tag identities the metadata injector owns outright. Everything else a
// component declares in <Helmet> overrides the injector's generic default.
const INJECTOR_OWNED_HEAD_TAGS = new Set([
  "title",
  "meta:name:description",
  "meta:name:keywords",
  "link:rel:canonical",
]);

// Matches a single <title>, <meta> or <link> in a head fragment.
const headTagPattern = () =>
  /<title\b[^>]*>[\s\S]*?<\/title>|<(?:meta|link)\b[^>]*?>/gi;

/**
 * Stable de-duplication key for a head tag, or null when the tag has no
 * identity worth de-duplicating on (e.g. <meta charset>).
 * @param {string} tag - A single head tag
 * @returns {string|null}
 */
function headTagIdentity(tag) {
  const attr = (name) => {
    const m = tag.match(
      new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i")
    );
    if (!m) return null;
    return (m[1] !== undefined ? m[1] : m[2]).trim().toLowerCase();
  };

  if (/^<title\b/i.test(tag)) return "title";

  if (/^<meta\b/i.test(tag)) {
    for (const key of ["name", "property", "http-equiv", "itemprop"]) {
      const value = attr(key);
      if (value) return `meta:${key}:${value}`;
    }
    return null;
  }

  if (/^<link\b/i.test(tag)) {
    const rel = attr("rel");
    if (!rel) return null;
    // Only rel values that must appear at most once are keyed by rel alone.
    // hreflang alternates, preloads and stylesheets legitimately repeat, so
    // they include the href and therefore collapse only on an exact duplicate.
    if (rel === "canonical") return "link:rel:canonical";
    return `link:rel:${rel}:${attr("href") || ""}`;
  }

  return null;
}

/**
 * Split a head fragment into tags paired with their identity.
 * @param {string} html - Head fragment
 * @returns {Array<{tag: string, identity: string|null}>}
 */
function splitHeadTags(html) {
  return (html.match(headTagPattern()) || []).map((tag) => ({
    tag,
    identity: headTagIdentity(tag),
  }));
}

/**
 * Render Helmet's tags in the same shape the metadata injector emits.
 *
 * react-helmet-async writes `<meta data-rh="true" property="og:title" ... />`.
 * That is valid HTML, but the SEO validators in scripts/ parse the build output
 * with attribute-order-sensitive regexes such as
 * `/<meta property="og:([^"]+)" content="([^"]+)">/`, so a Helmet-shaped tag
 * reads to them as a missing tag. Dropping the marker attribute and the XHTML
 * self-closing slash keeps the whole head in one convention and leaves those
 * validators working. It also matches how Helmet already behaves on the client
 * today, where it appends its tags rather than adopting the pre-rendered ones.
 *
 * @param {string} tag - A single head tag emitted by react-helmet-async
 * @returns {string}
 */
function normalizeHelmetTag(tag) {
  // Helmet always emits data-rh first, straight after the tag name, so anchoring
  // the match there keeps it away from any content inside <script>/<style>.
  const withoutMarker = tag.replace(
    /(<[a-z][a-z0-9-]*)\s+data-rh=(?:"[^"]*"|'[^']*')/gi,
    "$1"
  );
  // Only void elements get the self-closing slash removed; doing this blindly
  // could corrupt characters inside a JSON-LD payload.
  return /^<(?:meta|link|base)\b/i.test(withoutMarker)
    ? withoutMarker.replace(/\s*\/>$/, ">")
    : withoutMarker;
}

/**
 * Merge react-helmet-async SSR output with the metadata injector's head tags so
 * that every tag identity appears exactly once.
 *
 * Note that react-helmet-async emits `<title data-rh="true"></title>` even for a
 * component that declares no <Helmet> at all, so the empty-title case has to be
 * dropped here or every Helmet-free page would ship two <title> tags.
 *
 * @param {Object|null} helmet - helmetContext.helmet from ComponentRenderer
 * @param {string} injectorMeta - Head fragment from MetadataInjector
 * @returns {{meta: string, helmetMeta: string, helmetAssets: string}}
 */
function mergeHelmetHead(helmet, injectorMeta) {
  const section = (key) =>
    helmet && helmet[key] && typeof helmet[key].toString === "function"
      ? helmet[key].toString().trim()
      : "";

  // <base>, <style>, <script> carry no comparable identity, so they are always
  // additive. Multiple ld+json blocks per page are valid and already the norm here.
  const passthrough = ["base", "style", "script", "noscript"]
    .map(section)
    .filter(Boolean)
    .map(normalizeHelmetTag)
    .join("\n    ");

  const helmetTags = splitHeadTags(
    ["title", "meta", "link"].map(section).filter(Boolean).join("\n")
  );

  const injectorIdentities = new Set(
    splitHeadTags(injectorMeta)
      .map((t) => t.identity)
      .filter(Boolean)
  );
  const helmetIdentities = new Set(
    helmetTags.map((t) => t.identity).filter(Boolean)
  );

  // Helmet side: drop what the injector owns and actually emitted.
  const keptHelmetTags = helmetTags.filter(
    (t) =>
      !(
        t.identity &&
        injectorIdentities.has(t.identity) &&
        INJECTOR_OWNED_HEAD_TAGS.has(t.identity)
      )
  );

  // Injector side: drop what Helmet declared and the injector does not own.
  const keptInjectorMeta = injectorMeta
    .replace(headTagPattern(), (tag) => {
      const identity = headTagIdentity(tag);
      const overriddenByHelmet =
        identity &&
        helmetIdentities.has(identity) &&
        !INJECTOR_OWNED_HEAD_TAGS.has(identity);
      return overriddenByHelmet ? "" : tag;
    })
    // Tidy the whitespace-only lines left behind by removed tags.
    .replace(/\n[ \t]*(?=\n)/g, "");

  const isMetaish = (t) => /^<(?:title|meta)\b/i.test(t.tag);

  return {
    meta: keptInjectorMeta,
    helmetMeta: keptHelmetTags
      .filter(isMetaish)
      .map((t) => normalizeHelmetTag(t.tag))
      .join("\n    "),
    helmetAssets: [
      keptHelmetTags
        .filter((t) => !isMetaish(t))
        .map((t) => normalizeHelmetTag(t.tag))
        .join("\n    "),
      passthrough,
    ]
      .filter(Boolean)
      .join("\n    "),
  };
}

/**
 * Generate HTML for a route using React Server-Side Rendering
 * @param {string} route - The route to render
 * @param {Object} data - Additional data for the route
 * @returns {Object} - Object containing HTML and metadata
 */
async function generatePageHTML(route, data = {}) {
  try {
    // Get the component for this route
    const Component = getComponentForRoute(route);
    if (!Component) {
      throw new Error(`No component found for route: ${route}`);
    }

    // Get optimized assets
    const assets = assetExtractor.getOptimizedAssets();

    // Get critical CSS for inlining
    const criticalCSS = assetExtractor.extractCriticalCSSContent();

    // Create React element with props
    const props = {
      ...data,
      // Add any route-specific props here
      currentPath: route,
      // Pass language for all components (important for SSR translations)
      language: data.language || 'en',
    };

    // For blog listing page, load all posts for SSR
    if (route.endsWith('/blog') || route.endsWith('/blog/')) {
      try {
        const language = data.language || 'en';
        const allPosts = await getBlogPosts(language);

        const { firstBlogImage } = require('./src/utils/firstBlogImage');
        // Format posts for the Blog component
        props.posts = allPosts.map(post => ({
          id: post.id,
          title: post.title,
          date: post.date,
          dateModified: post.dateModified,
          description: post.description,
          previewImage: firstBlogImage(loadArticle(blogSlugToPostId[post.id], language).content)
        })).sort((a, b) => new Date(b.date) - new Date(a.date));

        console.log(`✅ Loaded ${props.posts.length} posts for blog listing in ${language}`);
      } catch (postsError) {
        console.warn(`⚠️ Could not load posts for blog listing:`, postsError.message);
        props.posts = [];
      }
    }

    // For blog posts, render content to HTML string for SSR (ALL languages)
    if (route.includes('/blog/') && !route.endsWith('/blog') && !route.endsWith('/blog/') && data.slug) {
      props.slug = data.slug;
      props.title = data.title;
      props.description = data.description;
      props.date = data.date;
      props.dateModified = data.dateModified;
      
      // SSR: Render blog content to HTML string
      try {
        const ReactDOMServer = require('react-dom/server');
        const language = data.language || 'en';
        
        const postId = blogSlugToPostId[data.slug];
        if (postId) {
          const postModule = loadArticle(postId, language);
          if (postModule && postModule.content) {
            // Keep React's text boundaries, including explicit spaces around links.
            // These article bodies are hydrated when the page loads.
            const contentHtml = ReactDOMServer.renderToString(postModule.content);
            props.content = contentHtml;
            // Expose the rendered article to the metadata injector so the
            // BlogPosting schema can report a real wordCount/reading time
            data.contentHtml = contentHtml;

            // Also use translated title if available
            if (postModule.title) {
              props.title = postModule.title;
            }
            
            console.log(`✅ SSR rendered ${language} content for ${data.slug}`);
          }
        }
      } catch (ssrError) {
        console.warn(`⚠️ Could not SSR blog content for ${data.slug}:`, ssrError.message);
      }
    }

    // Generate complete metadata (after blog content SSR so schema markup can
    // use the rendered article via data.contentHtml)
    const completeMetadata = metadataInjector.generateCompleteMetadata(
      route,
      props.posts ? { ...data, archive: props.posts } : data
    );

    // Render component to string
    const renderResult = componentRenderer.renderComponent(
      Component,
      props,
      route
    );

    // The renderer catches component errors and returns a "temporarily
    // unavailable" placeholder. Never ship that: fail the build instead.
    if (renderResult.error) {
      throw new Error(`SSR failed for ${route}: ${renderResult.error}`);
    }

    // Fold the component's <Helmet> declarations into the injector's head tags.
    // See mergeHelmetHead above for the precedence rule.
    const head = mergeHelmetHead(renderResult.helmet, completeMetadata.meta);

    const currentLang = data.language || config.defaultLanguage;
    const cookie = cookieCopy[currentLang];

    // Generate complete HTML document
    const html = `<!DOCTYPE html>
<html lang="${toHreflangCode(currentLang)}">
<head>
    <!-- Cookie Consent & Conditional GTM -->
    <script>
    (function(){
      var consent = localStorage.getItem('cookie_consent');
      if (consent === 'granted') {
        // Load GTM only if consent was granted
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-K2SGJ8JF');
      }
      window.loadGTM = function() {
        if (!window.gtmLoaded) {
          window.gtmLoaded = true;
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-K2SGJ8JF');
        }
      };
    })();
    </script>
    <!-- End Cookie Consent & Conditional GTM -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#000000">
    ${head.meta}
    ${head.helmetMeta}
    ${assets.preload}
    ${assets.css}
    ${head.helmetAssets}
    ${completeMetadata.script}
    <script>
        // Set initial route and language for React Router
        window.__INITIAL_ROUTE__ = "${route}";
        window.__INITIAL_LANGUAGE__ = "${currentLang}";
        ${props.posts ? `window.__INITIAL_POSTS__ = ${JSON.stringify(props.posts)};` : ''}
    </script>
</head>
<body>
    <!-- GTM noscript is intentionally omitted - requires consent -->
    <noscript>
        <div style="max-width: 1200px; margin: 0 auto; padding: 40px 20px; text-align: center; font-family: system-ui, sans-serif;">
            <p style="font-size: 1.5rem; font-weight: bold;">WhimsyLabs - Virtual Laboratory Software</p>
            <p>Please enable JavaScript to use this website.</p>
            <nav style="margin-top: 20px;">
                <a href="${currentLang === 'en' ? '' : '/' + currentLang}/educators/" style="margin: 0 10px;">${studentCopy[currentLang].educators}</a>
                <a href="${currentLang === 'en' ? '' : '/' + currentLang}/students/" style="margin: 0 10px;">${studentCopy[currentLang].students}</a>
                <a href="/industrial/" style="margin: 0 10px;">${studentCopy[currentLang].industry}</a>
            </nav>
        </div>
    </noscript>
    <div id="root">${renderResult.html}</div>
    ${assets.js}
    <!-- Cookie Consent Banner -->
    <div id="cookie-banner" style="display:none;position:fixed;bottom:0;left:0;right:0;background:#1f1968;color:#fff;padding:16px 20px;z-index:9999;box-shadow:0 -2px 10px rgba(0,0,0,0.2);">
      <div style="max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <p style="margin:0;flex:1;min-width:200px;font-size:14px;line-height:1.5;">
          ${cookie.message}
          <a href="${currentLang === 'en' ? '' : '/' + currentLang}/privacy/" style="color:#dabeff;text-decoration:underline;">${cookie.learnMore}</a>
        </p>
        <div style="display:flex;gap:10px;flex-shrink:0;">
          <button onclick="acceptCookies()" style="background:#dabeff;color:#1f1968;border:none;padding:10px 20px;border-radius:6px;cursor:pointer;font-weight:600;font-size:14px;">${cookie.accept}</button>
          <button onclick="rejectCookies()" style="background:transparent;color:#dabeff;border:2px solid #dabeff;padding:10px 20px;border-radius:6px;cursor:pointer;font-weight:600;font-size:14px;">${cookie.reject}</button>
        </div>
      </div>
    </div>
    <script>
    (function(){
      var consent = localStorage.getItem('cookie_consent');
      if (!consent) {
        document.getElementById('cookie-banner').style.display = 'block';
      }
    })();
    function acceptCookies() {
      localStorage.setItem('cookie_consent', 'granted');
      document.getElementById('cookie-banner').style.display = 'none';
      window.loadGTM();
    }
    function rejectCookies() {
      localStorage.setItem('cookie_consent', 'denied');
      document.getElementById('cookie-banner').style.display = 'none';
    }
    </script>
    <!-- End Cookie Consent Banner -->
</body>
</html>`;

    return {
      html,
      metadata: completeMetadata,
    };
  } catch (error) {
    console.error(`❌ Error generating HTML for route ${route}:`, error);
    throw error;
  }
}

/**
 * Generate all static pages
 */
async function generatePages() {
  try {
    const routes = await generateRouteConfigs();

    for (const route of routes) {
      const result = await generatePageHTML(route.path, {
        ...route.data,
        ...route.metadata,
        language: route.language
      });

      // Determine output path
      let outputPath;
      if (route.path === "/") {
        outputPath = `${config.distDir}/index.html`;
      } else if (route.path.match(/^\/[a-z]{2}$/) || route.path === `/${route.language}`) {
        // Language root page (e.g., /es, /fr)
        outputPath = `${config.distDir}${route.path}/index.html`;
      } else if (route.path.includes("/blog/") && !route.path.endsWith("/blog")) {
        // Blog post
        const pathParts = route.path.split('/');
        const blogIndex = pathParts.indexOf('blog');
        const slug = pathParts[blogIndex + 1];
        
        if (route.language === config.defaultLanguage) {
          outputPath = `${config.distDir}/blog/${slug}/index.html`;
        } else {
          outputPath = `${config.distDir}/${route.language}/blog/${slug}/index.html`;
        }
      } else {
        // Regular page
        const cleanPath = route.path.replace(/^\//, "").replace(/\/$/, "");
        outputPath = `${config.distDir}/${cleanPath}/index.html`;
      }

      // Ensure directory exists
      await fs.ensureDir(path.dirname(outputPath));

      // Write HTML file
      await fs.writeFile(outputPath, result.html);

      console.log(
        `✅ Generated ${outputPath.replace(config.distDir + "/", "")}`
      );
    }
  } catch (error) {
    console.error("❌ Error generating pages:", error);
    throw error;
  }
}

// Generate sitemap
async function generateSitemap() {
  try {
    const posts = await getBlogPosts('en'); // Use English posts for sitemap structure
    const { readSourceDates, lastmodTag, pageFiles } = require('./scripts/seo-static-content');
    const sourceDates = readSourceDates();
    const schoolRoutes = learningPageMetadata('en');
    const postKeys = new Map(Object.entries(blogPostSlugs).map(([id, slug]) => [slug, id]));

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`;

    // Generate URLs for each language with intelligent priority and changefreq
    const staticPages = [
      ...Object.keys(learningPageMetadata('en')).map(path => ({
        path: path + '/', priority: '0.8', changefreq: 'monthly'
      })),
      { path: '/students/', priority: '0.8', changefreq: 'monthly' },
      { path: '/', priority: '1.0', changefreq: 'daily' },
      { path: '/blog/', priority: '0.9', changefreq: 'daily' },
      { path: '/educators/', priority: '0.6', changefreq: 'weekly' },
      { path: '/features/', priority: '0.8', changefreq: 'weekly' },
      { path: '/bett/', priority: '0.5', changefreq: 'monthly' },
      { path: '/bett-2026/', priority: '0.3', changefreq: 'yearly' },
      { path: '/grants/', priority: '0.7', changefreq: 'weekly' }, // Grants index
      { path: '/grants/royal-society/', priority: '0.8', changefreq: 'weekly' }, // Royal Society Partnership Grants
      { path: '/grants/science-community/', priority: '0.7', changefreq: 'weekly' }, // Royal Society Science Community Grant
      { path: '/grants/british-science-week/', priority: '0.8', changefreq: 'weekly' },
      { path: '/grants/japan-education/', priority: '0.8', changefreq: 'weekly' }, // Japan MEXT/GIGA + foundation grants
      { path: '/grants/erasmus-plus/', priority: '0.9', changefreq: 'weekly' }, // Erasmus+ KA220 EU grants
      { path: '/grants/armourers/', priority: '0.7', changefreq: 'weekly' }, // Armourers & Brasiers science grants
      { path: '/grants/uk-school-funding/', priority: '0.7', changefreq: 'weekly' }, // Pupil Premium / SEN budgets
      { path: '/grants/us-education/', priority: '0.8', changefreq: 'weekly' }, // US Title IV-A / DonorsChoose
      { path: '/grants/inclusive-mainstream-fund/', priority: '0.8', changefreq: 'weekly' }, // DfE Inclusive Mainstream Fund 2026-27
      { path: '/faq/', priority: '0.9', changefreq: 'monthly' },
      { path: '/contact/', priority: '0.6', changefreq: 'monthly' },
      { path: '/privacy/', priority: '0.3', changefreq: 'yearly' },
      { path: '/data-security/', priority: '0.4', changefreq: 'yearly' },
      // DPA excluded from sitemap - single-language legal document, linked from footer
      { path: '/chemistry/', priority: '0.8', changefreq: 'weekly' }, // Subject landing page
      { path: '/biology/', priority: '0.8', changefreq: 'weekly' }, // Subject landing page
      { path: '/physics/', priority: '0.8', changefreq: 'weekly' }, // Subject landing page
      { path: '/ai-assessment/', priority: '0.8', changefreq: 'weekly' }, // Assessment pillar page
      { path: '/choose-virtual-lab/', priority: '0.8', changefreq: 'weekly' }, // Buyer's guide
      { path: '/send/', priority: '0.8', changefreq: 'weekly' }, // SEND accessibility page
      { path: '/industrial/', priority: '0.8', changefreq: 'weekly' }, // Industrial / vocational (English only)
      // landing-demo is now the homepage
    ];

    for (const page of staticPages) {
      // English-only pages appear once, with no alternate-language links.
      const isEnglishOnly = englishOnlyRoutes.includes(page.path.replace(/\/$/, ''));
      const pageLangs = isEnglishOnly ? [config.defaultLanguage] : config.supportedLanguages;

      const route = page.path.replace(/\/$/, '') || '/';
      for (const lang of pageLangs) {
        const langPrefix = lang === config.defaultLanguage ? '' : `/${lang}`;
        const url = `${config.siteUrl}${langPrefix}${page.path}`;

        sitemap += `
    <url>
        <loc>${url}</loc>${lastmodTag(sourceDates, pageFiles(route, lang, routeComponentMap[route], schoolRoutes))}
        <changefreq>${page.changefreq}</changefreq>
        <priority>${page.priority}</priority>`;

        // Add alternate language links (hreflang needs ISO 639-1: our /jp/ prefix is language "ja")
        for (const altLang of pageLangs) {
          const altLangPrefix = altLang === config.defaultLanguage ? '' : `/${altLang}`;
          const altUrl = `${config.siteUrl}${altLangPrefix}${page.path}`;
          sitemap += `
        <xhtml:link rel="alternate" hreflang="${toHreflangCode(altLang)}" href="${altUrl}"/>`;
        }
        sitemap += `
        <xhtml:link rel="alternate" hreflang="x-default" href="${config.siteUrl}${page.path}"/>`;

        sitemap += `
    </url>`;
      }
    }

    // Add blog posts with proper sorting by date (newest first)
    const sortedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sitemap += `
    <!-- Blog posts (${sortedPosts.length} total, ${config.supportedLanguages.length} languages each) -->`;
    
    for (const post of sortedPosts) {
      const key = postKeys.get(post.id);
      const allowedLangs = blogPostLanguageRestrictions[post.id]; // post.id is the slug

      for (const lang of config.supportedLanguages) {
        if (allowedLangs && !allowedLangs.includes(lang)) continue; // region-specific: omit unpublished languages
        const langPrefix = lang === config.defaultLanguage ? '' : `/${lang}`;
        const url = `${config.siteUrl}${langPrefix}/blog/${post.id}/`;

        sitemap += `
    <url>
        <loc>${url}</loc>${lastmodTag(sourceDates, key ? [lang === 'en'
          ? 'src/Components/blog/Post' + key.slice(4) + '.js'
          : 'src/i18n/blog/' + key + '/' + toHreflangCode(lang) + '.js'] : [])}
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>`;

        // Add alternate language links for blog posts (hreflang needs ISO 639-1: /jp/ prefix is language "ja")
        for (const altLang of config.supportedLanguages) {
          if (allowedLangs && !allowedLangs.includes(altLang)) continue; // region-specific: omit unpublished languages
          const altLangPrefix = altLang === config.defaultLanguage ? '' : `/${altLang}`;
          const altUrl = `${config.siteUrl}${altLangPrefix}/blog/${post.id}/`;
          sitemap += `
        <xhtml:link rel="alternate" hreflang="${toHreflangCode(altLang)}" href="${altUrl}"/>`;
        }
        if (!allowedLangs || allowedLangs.includes(config.defaultLanguage)) {
          sitemap += `
        <xhtml:link rel="alternate" hreflang="x-default" href="${config.siteUrl}/blog/${post.id}/"/>`;
        }
        
        sitemap += `
    </url>`;
      }
    }

    sitemap += `
</urlset>`;

    await fs.writeFile(`${config.distDir}/sitemap.xml`, sitemap);
    console.log(`✅ Generated sitemap.xml with ${sortedPosts.length} blog posts`);
  } catch (error) {
    console.error("❌ Error generating sitemap:", error);
  }
}

// Generate robots.txt
async function generateRobotsTxt() {
  try {
    const BuildValidator = require('./scripts/build-validator.js');
    const validator = new BuildValidator(config.distDir, config.siteUrl);
    
    const posts = await getBlogPosts('en'); // Use English posts for robots.txt structure
    const robotsTxtContent = await validator.generateRobotsTxt(posts);

    await fs.writeFile(`${config.distDir}/robots.txt`, robotsTxtContent);
    console.log(`✅ Generated robots.txt automatically based on build content`);
  } catch (error) {
    console.error("❌ Error generating robots.txt:", error);
  }
}

// Generate llms.txt, the emerging convention AI assistants and crawlers use
// to discover a site's key content (https://llmstxt.org/)
async function generateLlmsTxt() {
  try {
    const posts = await getBlogPosts('en');
    const sortedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    let llmsTxt = `# WhimsyLabs

> WhimsyLabs simulates what happens when you do science your own way. Teachers can assign a practical from the curriculum library, adapt it or build their own. The beta builder offers optional AI drafting. Teachers control sample variation, review marked work and can replay each attempt. Technique and equipment choice contribute to the grade. Exam mode is assessment only. WhimsyCat guides pupils only from their actions in the lab. There is no open chat box. One assessment question asks pupils to reflect on what they did. All packages include desktop and VR access. Homework is currently available on desktop. Tablet support is planned for 2027. Homework on personal headsets and phones is not yet available. SafeLab is the UK industrial training pilot. Winner of the BETT 2025 Kids Judge Award (Best Science Lab, Start Up). WhimsyLabs was featured in Tech & Learning’s Best of BETT 2026.

The site is available in English (default, no URL prefix), Spanish (/es/), French (/fr/), German (/de/), and Japanese (/jp/).

Full text of every key page and blog post: ${config.siteUrl}/llms-full.txt

## Industry

- [SafeLab by WhimsyLabs](${config.siteUrl}/industrial/): UK pilot for process operators and laboratory staff practising safety and quality procedures. Employers can enquire about the pilot on this page.

## Education

- [Free science challenges for students](${config.siteUrl}/students/) offers four browser activities with printable classroom extensions.
${Object.entries(learningPageMetadata('en')).map(([route, meta]) =>
  `- [${meta.heading || meta.title}](${config.siteUrl}${route}/): ${meta.description}`
).join('\n')}

- [Home](${config.siteUrl}/): What WhimsyLabs is, how the physics-first simulation and AI assessment work
- [Features](${config.siteUrl}/features/): Full feature set, realistic simulations, AI assessment, cross-platform access
- [For educators](${config.siteUrl}/educators/): Solutions for schools and K-12 classrooms, trials, and onboarding
- [WhimsyLabs at Bett UK 2027](${config.siteUrl}/bett/) — Find stand SM72 at ExCeL London, 20–22 January 2027. Explore the stand and request a meeting.
- [How WhimsyLabs assesses practical skills](${config.siteUrl}/ai-assessment/): How teachers review technique, equipment choices and reflection questions
- [How to Choose Virtual Lab Software](${config.siteUrl}/choose-virtual-lab/): Try a titration challenge and see what to ask about replays, marking and custom labs
- [SEND Science Practicals](${config.siteUrl}/send/): Accessible practicals, control remapping, text-to-speech, self-paced modes
- [Virtual Chemistry Lab](${config.siteUrl}/chemistry/): Titrations, reactions, electrolysis with simulated chemistry
- [Virtual Biology Lab](${config.siteUrl}/biology/): Dissections, microscopy, and physiology
- [Virtual Physics Lab](${config.siteUrl}/physics/): Mechanics, circuits, waves on a real-time physics engine
- [FAQ](${config.siteUrl}/faq/): dozens of answered questions on pricing, setup, VR requirements, and curriculum fit
- [Grants](${config.siteUrl}/grants/): Funding options, eligibility and exclusions for school science projects
- [Data Security](${config.siteUrl}/data-security/): How student data is handled and what schools can review
- [Contact](${config.siteUrl}/contact/): Book a demo or request a school trial

## Blog

`;

    for (const post of sortedPosts) {
      const description = (post.description || '').replace(/\s+/g, ' ').trim();
      llmsTxt += `- [${post.title}](${config.siteUrl}/blog/${post.id}/): ${description}\n`;
    }

    await fs.writeFile(`${config.distDir}/llms.txt`, llmsTxt);
    console.log(`✅ Generated llms.txt with ${sortedPosts.length} blog posts`);

    await generateLlmsFullTxt(sortedPosts);
  } catch (error) {
    console.error("❌ Error generating llms.txt:", error);
    throw error;
  }
}

// llms-full.txt: the full-text companion to llms.txt, so AI assistants can
// ingest the whole English site's content in one fetch (https://llmstxt.org/)
async function generateLlmsFullTxt(sortedPosts) {
  const { extractPageText } = require('./scripts/seo-static-content');
  const readPage = async (routePath) => {
    const filePath = path.join(config.distDir, routePath, 'index.html');
    return extractPageText(await fs.readFile(filePath, 'utf8'), routePath);
  };

  const keyPages = [
    ...Object.entries(learningPageMetadata('en')).map(([route, meta]) => ({
      path: route + '/', title: meta.heading || meta.title
    })),
    { path: '/industrial/', title: 'SafeLab for industry' },
    { path: '/students/', title: 'Virtual labs for students' },
    { path: '/', title: 'Home' },
    { path: '/features/', title: 'Features' },
    { path: '/educators/', title: 'For educators' },
    { path: '/ai-assessment/', title: 'Assessing technique and practical skills' },
    { path: '/choose-virtual-lab/', title: 'How to Choose Virtual Lab Software' },
    { path: '/send/', title: 'SEND Science Practicals' },
    { path: '/chemistry/', title: 'Virtual Chemistry Lab' },
    { path: '/biology/', title: 'Virtual Biology Lab' },
    { path: '/physics/', title: 'Virtual Physics Lab' },
    { path: '/faq/', title: 'FAQ' },
    { path: '/grants/', title: 'Grants' },
    { path: '/data-security/', title: 'Data Security' }
  ];

  let fullTxt = `# WhimsyLabs (full content)

> Full-text version of https://whimsylabs.ai/ for AI assistants. See ${config.siteUrl}/llms.txt for the index. All URLs below are canonical.

`;

  let included = 0;
  for (const page of keyPages) {
    const text = await readPage(page.path);
    if (!text) continue;
    fullTxt += `## ${page.title}\nURL: ${config.siteUrl}${page.path}\n\n${text}\n\n`;
    included++;
  }

  fullTxt += `# Blog posts\n\n`;
  for (const post of sortedPosts) {
    const text = await readPage(`/blog/${post.id}/`);
    if (!text) continue;
    fullTxt += `## ${post.title}\nURL: ${config.siteUrl}/blog/${post.id}/\nDate: ${post.date}\n\n${text}\n\n`;
    included++;
  }

  await fs.writeFile(`${config.distDir}/llms-full.txt`, fullTxt);
  console.log(`✅ Generated llms-full.txt with ${included} pages of full text`);
}

// Validate build consistency
async function validateBuild() {
  try {
    console.log("🔍 Validating build consistency...");
    const BuildValidator = require('./scripts/build-validator.js');
    const validator = new BuildValidator(config.distDir, config.siteUrl);
    
    const result = await validator.validate();
    
    if (!result.success) {
      console.warn("⚠️ Build validation found issues - see details above");
      return false;
    }
    
    return true;
  } catch (error) {
    console.error("❌ Error during build validation:", error);
    return false;
  }
}

// Generate language detection script for client-side routing
async function generateLanguageDetection() {
  console.log('🔄 Generating language detection script...');
  
  const detectionScript = `
// Language detection and routing for WhimsyLabs
(function() {
  'use strict';
  
  const SUPPORTED_LANGUAGES = ${JSON.stringify(config.supportedLanguages)};
  const DEFAULT_LANGUAGE = '${config.defaultLanguage}';
  
  function getCurrentLanguageFromPath() {
    const path = window.location.pathname;
    const langCode = path.split('/')[1];
    return SUPPORTED_LANGUAGES.includes(langCode) ? langCode : DEFAULT_LANGUAGE;
  }
  
  function getBrowserLanguage() {
    const browserLang = navigator.language.split('-')[0];
    return SUPPORTED_LANGUAGES.includes(browserLang) ? browserLang : DEFAULT_LANGUAGE;
  }
  
  function shouldRedirectForLanguage() {
    const currentLang = getCurrentLanguageFromPath();
    const browserLang = getBrowserLanguage();
    const isRootPath = window.location.pathname === '/';
    
    // Only redirect from root path and if browser language is different
    return isRootPath && browserLang !== DEFAULT_LANGUAGE && currentLang === DEFAULT_LANGUAGE;
  }
  
  // Initialize language detection
  if (shouldRedirectForLanguage()) {
    const browserLang = getBrowserLanguage();
    const newPath = '/' + browserLang + '/';
    
    // Use replace to avoid adding to history
    window.location.replace(newPath);
  }
  
  // Make language utilities available globally
  window.WhimsyLabsI18n = {
    getCurrentLanguage: getCurrentLanguageFromPath,
    getBrowserLanguage: getBrowserLanguage,
    supportedLanguages: SUPPORTED_LANGUAGES,
    defaultLanguage: DEFAULT_LANGUAGE
  };
})();
`;

  await fs.ensureDir(`${config.distDir}/js`);
  await fs.writeFile(`${config.distDir}/js/language-detection.js`, detectionScript);
  console.log('✅ Language detection script generated');
}

// Generate 200-status redirect stubs for region-specific posts in languages they are
// not published in (e.g. /de/blog/<uk-post>/ -> /blog/<uk-post>/). Static MPA redirect
// (meta refresh + JS) with noindex + a canonical to the English URL. These pages exist
// (HTTP 200) so the localized URL is a real redirect rather than a 404. SEO/content
// validators detect and skip them via scripts/is-redirect-stub.js.
async function generateRestrictedRedirects() {
  let count = 0;
  for (const [slug, allowedLangs] of Object.entries(blogPostLanguageRestrictions)) {
    const targetPath = `/blog/${slug}/`; // English (default) canonical URL
    for (const lang of config.supportedLanguages) {
      if (lang === config.defaultLanguage || allowedLangs.includes(lang)) continue;
      const dir = `${config.distDir}/${lang}/blog/${slug}`;
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="robots" content="noindex, follow">
    <title>Redirecting to English version | WhimsyLabs</title>
    <link rel="canonical" href="${config.siteUrl}${targetPath}">
    <meta http-equiv="refresh" content="0; url=${targetPath}">
    <script>window.location.replace("${targetPath}");</script>
</head>
<body>
    <p>This article is available in English. Redirecting to <a href="${targetPath}">${targetPath}</a>.</p>
</body>
</html>`;
      await fs.ensureDir(dir);
      await fs.writeFile(`${dir}/index.html`, html);
      count++;
    }
  }
  if (count > 0) {
    console.log(`🔁 Generated ${count} language redirect stubs for region-specific posts`);
  }
}

// Main build function
async function build() {
  try {
    console.log("🚀 Starting static site generation...");
    console.log(`🌍 Building for languages: ${config.supportedLanguages.join(', ')}`);

    // Generate blog data first
    console.log("📝 Generating blog data...");
    const { generateBlogData } = require('./scripts/generate-blog-data.js');
    await generateBlogData();

    await loadReactComponents();
    await setupDist();
    await copyAssets();
    require('./scripts/exclude-tts').excludeNarration();
    await convertBlogPosts();
    await generatePages();
    await generateRestrictedRedirects();
    // Keep bookmarks, campaign parameters and fragments from the old educator URLs.
    for (const lang of config.supportedLanguages) {
      const prefix = lang === config.defaultLanguage ? '' : '/' + lang;
      const target = prefix + '/educators/';
      const dir = config.distDir + prefix + '/services';
      await fs.ensureDir(dir);
      await fs.writeFile(dir + '/index.html', `<!doctype html>
<html lang="${lang === 'jp' ? 'ja' : lang}"><head><meta charset="utf-8">
<title>${studentCopy[lang].educators} | WhimsyLabs</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${config.siteUrl}${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><a href="${target}">${studentCopy[lang].educators}</a></body></html>`);
    }
    await generateSitemap();
    await generateRobotsTxt();
    if (config.supportedLanguages.includes('en')) await generateLlmsTxt();
    await generateLanguageDetection();
    
    // Final validation step
    const validationPassed = await validateBuild();

    console.log("✅ Static site generation complete!");
    console.log(`📊 Generated static files for ${config.supportedLanguages.length} languages`);
    
    if (!validationPassed) {
      console.log("⚠️ Note: Some validation issues were found (see details above)");
    }
  } catch (error) {
    console.error("❌ Build failed:", error);
    process.exit(1);
  }
}

// Run the build
if (require.main === module) {
  build();
}

module.exports = { build };
