import React, { useState, useEffect, useMemo } from 'react';
// Removed React Router - using direct HTML links
import StaticPageHead from './StaticPageHead';
import './Blog.css';
import BubbleContainer from './BubbleContainer';
import Header from './Header';
import Footer from './Footer';
import BlogPreview from './BlogPreview';
import { getAllBlogPosts } from '../i18n/blogDataGenerator';
import { useTranslation } from '../i18n/translations';
// Per-post language allowlist (keyed by slug). Region-specific posts are hidden from
// the listing in languages they are not published in.
import blogPostLanguageRestrictions from '../i18n/blogPostLanguageRestrictions.json';
import blogPostSlugs from '../i18n/blogPostSlugs.json';

// Import posts statically for fallback
import * as Post1 from './blog/Post1';
import * as Post2 from './blog/Post2';
import * as Post3 from './blog/Post3';
import * as Post4 from "./blog/Post4";
import * as Post5 from "./blog/Post5";
import * as Post6 from "./blog/Post6";
import * as Post7 from './blog/Post7';
import * as Post8 from './blog/Post8';
import * as Post9 from './blog/Post9';
import * as Post10 from './blog/Post10';
import * as Post11 from './blog/Post11';
import * as Post12 from './blog/Post12';
import * as Post13 from './blog/Post13';
import * as Post14 from './blog/Post14';
import * as Post15 from './blog/Post15';
import * as Post16 from './blog/Post16';
import * as Post17 from './blog/Post17';
import * as Post18 from './blog/Post18';
import * as Post19 from './blog/Post19';
import * as Post20 from './blog/Post20';
import * as Post21 from './blog/Post21';
import * as Post22 from './blog/Post22';
import * as Post23 from './blog/Post23';
import * as Post24 from './blog/Post24';
import * as Post25 from './blog/Post25';
import * as Post26 from './blog/Post26';
import * as Post27 from './blog/Post27';
import * as Post28 from './blog/Post28';
import * as Post29 from './blog/Post29';
import * as Post30 from './blog/Post30';
import * as Post31 from './blog/Post31';
import * as Post32 from './blog/Post32';
import * as Post33 from './blog/Post33';
import * as Post34 from './blog/Post34';
import * as Post38 from './blog/Post38';

// Blog categories for filtering
const BLOG_CATEGORIES = {
  all: { label: 'All Posts', keywords: [] },
  'ai-education': { 
    label: 'AI Education', 
    keywords: ['AI tutor', 'artificial intelligence', 'WhimsyCat', 'machine learning', 'personalized learning', 'AI-powered']
  },
  'virtual-labs': { 
    label: 'Virtual Labs', 
    keywords: ['virtual lab', 'simulation', 'physics engine', 'sandbox', 'online lab', 'digital lab']
  },
  'teaching-resources': { 
    label: 'Teaching Resources', 
    keywords: ['teacher', 'classroom', 'curriculum', 'lesson', 'educator', 'teaching']
  },
  'stem-careers': { 
    label: 'STEM Careers', 
    keywords: ['career', 'workforce', 'industry', 'professional', 'job', 'employment']
  },
  'research': { 
    label: 'Research & Studies', 
    keywords: ['research', 'study', 'OECD', 'data', 'statistics', 'evidence']
  }
};

// Map posts to categories based on content/keywords
const categorizePost = (post) => {
  const searchText = `${post.title} ${post.description || ''}`.toLowerCase();
  const categories = [];
  
  Object.entries(BLOG_CATEGORIES).forEach(([key, { keywords }]) => {
    if (key === 'all') return;
    if (keywords.some(kw => searchText.includes(kw.toLowerCase()))) {
      categories.push(key);
    }
  });
  
  return categories.length > 0 ? categories : ['teaching-resources']; // Default category
};

// Fallback posts for build system compatibility
const fallbackPosts = [
  {
    id: Post1.slug,
    title: Post1.title,
    content: Post1.content,
    date: Post1.date,
    description: Post1.description,
  },
  {
    id: Post2.slug,
    title: Post2.title,
    content: Post2.content,
    date: Post2.date,
    description: Post2.description,
  },
  {
    id: Post3.slug,
    title: Post3.title,
    content: Post3.content,
    date: Post3.date,
    description: Post3.description,
  },
  {
    id: Post4.slug,
    title: Post4.title,
    content: Post4.content,
    date: Post4.date,
    description: Post4.description,
  },
  {
    id: Post5.slug,
    title: Post5.title,
    content: Post5.content,
    date: Post5.date,
    description: Post5.description,
  },
  {
    id: Post6.slug,
    title: Post6.title,
    content: Post6.content,
    date: Post6.date,
    description: Post6.description,
  },
  {
    id: Post7.slug,
    title: Post7.title,
    content: Post7.content,
    date: Post7.date,
    description: Post7.description,
  },
  {
    id: Post8.slug,
    title: Post8.title,
    content: Post8.content,
    date: Post8.date,
    description: Post8.description,
  },
  {
    id: Post9.slug,
    title: Post9.title,
    content: Post9.content,
    date: Post9.date,
    description: Post9.description,
  },
  {
    id: Post10.slug,
    title: Post10.title,
    content: Post10.content,
    date: Post10.date,
    description: Post10.description,
  },
  {
    id: Post11.slug,
    title: Post11.title,
    content: Post11.content,
    date: Post11.date,
    description: Post11.description,
  },
  {
    id: Post12.slug,
    title: Post12.title,
    content: Post12.content,
    date: Post12.date,
    description: Post12.description,
  },
  {
    id: Post13.slug,
    title: Post13.title,
    content: Post13.content,
    date: Post13.date,
    description: Post13.description,
  },
  {
    id: Post14.slug,
    title: Post14.title,
    content: Post14.content,
    date: Post14.date,
    description: Post14.description,
  },
  {
    id: Post15.slug,
    title: Post15.title,
    content: Post15.content,
    date: Post15.date,
    description: Post15.description,
  },
  {
    id: Post16.slug,
    title: Post16.title,
    content: Post16.content,
    date: Post16.date,
    description: Post16.description,
  },
  {
    id: Post17.slug,
    title: Post17.title,
    content: Post17.content,
    date: Post17.date,
    description: Post17.description,
  },
  {
    id: Post18.slug,
    title: Post18.title,
    content: Post18.content,
    date: Post18.date,
    description: Post18.description,
  },
  {
    id: Post19.slug,
    title: Post19.title,
    content: Post19.content,
    date: Post19.date,
    description: Post19.description,
  },
  {
    id: Post20.slug,
    title: Post20.title,
    content: Post20.content,
    date: Post20.date,
    description: Post20.description,
  },
  {
    id: Post21.slug,
    title: Post21.title,
    content: Post21.content,
    date: Post21.date,
    description: Post21.description,
  },
  {
    id: Post22.slug,
    title: Post22.title,
    content: Post22.content,
    date: Post22.date,
    description: Post22.description,
  },
  {
    id: Post23.slug,
    title: Post23.title,
    content: Post23.content,
    date: Post23.date,
    description: Post23.description,
  },
  {
    id: Post24.slug,
    title: Post24.title,
    content: Post24.content,
    date: Post24.date,
    description: Post24.description,
  },
  {
    id: Post25.slug,
    title: Post25.title,
    content: Post25.content,
    date: Post25.date,
    description: Post25.description,
  },
  {
    id: Post26.slug,
    title: Post26.title,
    content: Post26.content,
    date: Post26.date,
    description: Post26.description,
  },
  {
    id: Post27.slug,
    title: Post27.title,
    content: Post27.content,
    date: Post27.date,
    description: Post27.description,
  },
  {
    id: Post28.slug,
    title: Post28.title,
    content: Post28.content,
    date: Post28.date,
    description: Post28.description,
  },
  {
    id: Post29.slug,
    title: Post29.title,
    content: Post29.content,
    date: Post29.date,
    description: Post29.description,
  },
  {
    id: Post30.slug,
    title: Post30.title,
    content: Post30.content,
    date: Post30.date,
    description: Post30.description,
  },
  {
    id: Post31.slug,
    title: Post31.title,
    content: Post31.content,
    date: Post31.date,
    description: Post31.description,
  },
  {
    id: Post32.slug,
    title: Post32.title,
    content: Post32.content,
    date: Post32.date,
    description: Post32.description,
  },
  {
    id: Post33.slug,
    title: Post33.title,
    content: Post33.content,
    date: Post33.date,
    description: Post33.description,
  },
  {
    id: Post34.slug,
    title: Post34.title,
    content: Post34.content,
    date: Post34.date,
    description: Post34.description,
  },
  {
    id: Post38.slug,
    title: Post38.title,
    content: Post38.content,
    date: Post38.date,
    description: Post38.description,
  }
].sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort posts from newest to oldest

// Mapping from old slugs to new post IDs
// Slug -> post ID, derived from the shared source of truth so this can never
// drift from build.js / generate-blog-data.js.
const slugToPostId = Object.fromEntries(
  Object.entries(blogPostSlugs).map(([id, slug]) => [slug, id])
);

// Reverse mapping from post IDs to slugs
const postIdToSlug = Object.fromEntries(
  Object.entries(slugToPostId).map(([slug, postId]) => [postId, slug])
);

const Blog = (props = {}) => {
  const { language } = props;
  const [activePostId] = useState(null);

  // Use the build-time/SSR post list (full and language-filtered) so crawlers see every
  // post in the server-rendered HTML. The client reuses the same list via
  // window.__INITIAL_POSTS__ to avoid a hydration mismatch; fallbackPosts is a last resort.
  const getInitialPosts = () => {
    if (props.posts && props.posts.length > 0) {
      return props.posts;
    }
    if (typeof window !== 'undefined' && Array.isArray(window.__INITIAL_POSTS__) && window.__INITIAL_POSTS__.length > 0) {
      return window.__INITIAL_POSTS__;
    }
    return fallbackPosts;
  };

  const initialPosts = getInitialPosts();
  const [posts, setPosts] = useState(initialPosts);
  const [loading, setLoading] = useState(initialPosts.length === 0);
  const [currentLanguage, setCurrentLanguage] = useState(props.language || 'en');
  const { t } = useTranslation(currentLanguage);
  const [languagePrefix, setLanguagePrefix] = useState(
    props.language && props.language !== 'en' ? `/${props.language}` : ''
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');

  const postsPerPage = 10; // Set pagination limit
  
  // Featured posts for internal linking (manually curated key articles)
  const featuredPostIds = [
    'virtual-lab-software-guide-2026',           // Comprehensive guide
    'ai-science-tutor-classroom-what-works',     // AI education
    'how-to-choose-virtual-lab-software-school', // Buying guide
    'whimsylabs-wins-techlearning-best-of-bett-2026' // Award/credibility
  ];

  useEffect(() => {
    // Set language prefix based on props or URL
    let language = props.language || 'en';
    let langPrefix = '';

    if (!props.language && typeof window !== 'undefined') {
      const currentPath = window.location.pathname;
      const pathParts = currentPath.split('/').filter(part => part);
      if (pathParts.length > 0 && ['en', 'de', 'fr', 'es', 'jp'].includes(pathParts[0])) {
        language = pathParts[0];
      }
    }

    if (language !== 'en') {
      langPrefix = `/${language}`;
    }

    setCurrentLanguage(language);
    setLanguagePrefix(langPrefix);

    // Enrich previews with article content while preserving the publication
    // metadata already shipped in this language's static document.
    const publishedPosts = new Map(initialPosts.map(post => [post.slug || postIdToSlug[post.id] || post.id, post]));
    const loadBlogPosts = async () => {
      console.log('Blog: Loading posts client-side for language:', language);

      try {
        const blogPosts = await getAllBlogPosts(language);

        if (blogPosts && blogPosts.length > 0) {
          const formattedPosts = blogPosts.map(post => {
            const slug = post.slug || postIdToSlug[post.id] || post.id;
            const publishedPost = publishedPosts.get(slug);
            return {
              id: slug,
              postId: post.postId || post.id,
              title: publishedPost?.title || post.title,
              content: post.content,
              date: publishedPost?.date || post.date,
              description: publishedPost?.description || post.description
            };
          }).sort((a, b) => new Date(b.date) - new Date(a.date));

          setPosts(formattedPosts);
        } else {
          console.log('Blog: No additional content found, keeping published posts');
          setPosts(initialPosts);
        }
      } catch (error) {
        console.error('Blog: Error loading posts:', error);
        setPosts(initialPosts);
      }

      setLoading(false);
    };

    loadBlogPosts();
  }, [props.posts, props.language, initialPosts]);

  // Keep the complete static list during the first client render. Pagination
  // starts after hydration so React can retain the existing article elements.
  const [hasHydrated, setHasHydrated] = useState(false);
  useEffect(() => { setHasHydrated(true); }, []);
  
  // Merge translated metadata (title, description) with fallback content for preview cards
  // This ensures translated titles show while content extraction still works
  const postsWithCategories = useMemo(() => {
    const displayPosts = posts.length > 0 ? posts.map(post => {
      const fallbackPost = fallbackPosts.find(fp => fp.id === post.id);
      return {
        ...post,
        content: post.content || (fallbackPost ? fallbackPost.content : null),
        categories: categorizePost(post)
      };
    }) : fallbackPosts.map(post => ({
      ...post,
      categories: categorizePost(post)
    }));
    // Exclude region-specific posts not published in the current language (applies to
    // both the fallbackPosts SSR render and the client-loaded list).
    return displayPosts.filter(post => {
      // Keyed by slug. The generated post list carries `slug` alongside an id like
      // "post55", while fallbackPosts set `id` to the slug itself, so check both,
      // otherwise this filter silently passes everything on the generated-list path.
      const allowed = blogPostLanguageRestrictions[post.slug || post.id];
      return !allowed || allowed.includes(currentLanguage);
    });
  }, [posts, currentLanguage]);
  
  // Filter posts by category
  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return postsWithCategories;
    return postsWithCategories.filter(post => 
      post.categories.includes(activeCategory)
    );
  }, [postsWithCategories, activeCategory]);
  
  // Get featured posts for internal linking
  const featuredPosts = useMemo(() => {
    return postsWithCategories.filter(post => 
      featuredPostIds.includes(post.id)
    ).slice(0, 4);
  }, [postsWithCategories]);
  
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = hasHydrated ? filteredPosts.slice(indexOfFirstPost, indexOfLastPost) : filteredPosts;
  
  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);
  
  // Generate Blog schema markup
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "WhimsyLabs Blog",
    "description": t("blog.description"),
    "url": `https://whimsylabs.ai${languagePrefix}/blog/`,
    "inLanguage": currentLanguage === 'jp' ? 'ja' : currentLanguage,
    "publisher": {
      "@type": "Organization",
      "name": "WhimsyLabs",
      "url": "https://whimsylabs.ai",
      "logo": {
        "@type": "ImageObject",
        "url": "https://whimsylabs.ai/whimsylabs-logo.png"
      }
    },
    "blogPost": postsWithCategories.slice(0, 10).map(post => ({
      "@type": "BlogPosting",
      "@id": `https://whimsylabs.ai${languagePrefix}/blog/${post.id}/`,
      "headline": post.title,
      "description": post.description || post.title,
      "datePublished": post.date,
      "url": `https://whimsylabs.ai${languagePrefix}/blog/${post.id}/`,
      "author": {
        "@type": "Organization",
        "name": "WhimsyLabs"
      }
    }))
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <main className="container-fluid text-center p-0">
        <Header currentLang={currentLanguage} />
        <BubbleContainer speed={50} restrictOverflow={true} bubbleCount={3}>
          <div className="blog-container">
            <div className="posts-section">
              <div className="post-box loading-box">
                <div className="loading-spinner"></div>
                <p className="loading-text" role="status">{t("common.loading")}</p>
              </div>
            </div>
          </div>
        </BubbleContainer>
        <Footer language={language} />
      </main>
    );
  }

  return (
    <main className="container-fluid text-center p-0">
      <StaticPageHead>
        <title>{t("blog.title")}</title>
        <meta name="description" content={t("blog.description")} />
        <meta name="keywords" content="virtual lab software, AI science tutor, STEM education blog, virtual chemistry lab, virtual physics lab, science education resources, EdTech blog" />
        <link rel="canonical" href={`https://whimsylabs.ai${languagePrefix}/blog/`} />
        <script type="application/ld+json">
          {JSON.stringify(blogSchema)}
        </script>
      </StaticPageHead>
      <Header currentLang={currentLanguage} />
      <BubbleContainer speed={50} restrictOverflow={true} bubbleCount={3}>
        <div className="blog-container">
          {/* Full-width header */}
          <header className="blog-header">
            <h1 className="blog-page-title">{t("blog.ui.heading")}</h1>
            <p className="blog-intro">
              {t("blog.ui.intro")}
            </p>
          </header>
          
          {/* Full-width Featured Posts Section */}
          {featuredPosts.length > 0 && activeCategory === 'all' && (
            <section className="featured-posts-section" aria-label={t("blog.ui.featured")}>
              <h2 className="featured-posts-heading">{t("blog.ui.featured")}</h2>
              <div className="featured-posts-grid">
                {featuredPosts.map((post) => (
                  <a 
                    key={post.id} 
                    href={`${languagePrefix}/blog/${post.id}/`}
                    className="featured-post-card"
                  >
                    <h3 className="featured-post-title">{post.title}</h3>
                    <p className="featured-post-desc">{post.description}</p>
                  </a>
                ))}
              </div>
            </section>
          )}
          
          {/* Main content area: filters + posts + sidebar */}
          <div className="blog-main-content">
            <div className="blog-posts-wrapper">
              {/* Category Filters */}
              <nav className="blog-categories" aria-label={t("blog.ui.categoriesLabel")}>
                <h2 className="visually-hidden">{t("blog.ui.filterByTopic")}</h2>
                <ul className="category-filter-list">
                  {Object.keys(BLOG_CATEGORIES).map((key) => (
                    <li key={key}>
                      <button
                        className={`category-filter-btn ${activeCategory === key ? 'active' : ''}`}
                        onClick={() => setActiveCategory(key)}
                        aria-pressed={activeCategory === key}
                      >
                        {t(`blog.ui.categories.${key}`)}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              
              <section className="posts-section blog-index" aria-label={t("blog.ui.posts")}>
            <h2 className="visually-hidden">
              {activeCategory === 'all' ? t('blog.ui.allPosts') : `${t('blog.ui.articles')}: ${t(`blog.ui.categories.${activeCategory}`)}`}
            </h2>
            {currentPosts.length === 0 ? (
              <div className="no-posts-message">
                <p>{t("blog.ui.emptyCategory")} <button onClick={() => setActiveCategory('all')} className="link-button">{t("blog.ui.viewAllPosts")}</button></p>
              </div>
            ) : currentPosts.map((post, index) => (
              <BlogPreview key={post.id} post={post} languagePrefix={languagePrefix} index={index} />
            ))}

            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <button
                  className="pagination-button"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  {t("blog.ui.previousPage")}
                </button>

                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      className={`pagination-number ${currentPage === pageNum ? 'active' : ''}`}
                      onClick={() => handlePageClick(pageNum)}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  className="pagination-button"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  {t("blog.ui.nextPage")}
                </button>
              </div>
            )}
              </section>
            </div>
            {/* End blog-posts-wrapper */}
          
            <div className="sidebar">
              <h2>{t("blog.ui.posts")}</h2>
              <ul>
                {postsWithCategories.map((post) => (
                  <li
                    key={post.id}
                    className={activePostId === post.id ? 'active' : ''}
                  >
                    <a href={`${languagePrefix}/blog/${post.id}/`}>{post.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* End blog-main-content */}
        </div>
      </BubbleContainer>
      <Footer language={currentLanguage} />
    </main>
  );
};

export default Blog;
