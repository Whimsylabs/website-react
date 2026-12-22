import React, { useState, useEffect, useMemo } from 'react';
// Removed React Router - using direct HTML links
import { Helmet } from 'react-helmet-async';
import './Blog.css';
import BubbleContainer from './BubbleContainer';
import Header from './Header';
import Footer from './Footer';
import BlogPreview from './BlogPreview';
import { getAllBlogPosts, fallbackPosts } from '../i18n/blogDataGenerator';
// Per-post language allowlist (keyed by slug). Region-specific posts are hidden from
// the listing in languages they are not published in.
import blogPostLanguageRestrictions from '../i18n/blogPostLanguageRestrictions.json';
import blogPostSlugs from '../i18n/blogPostSlugs.json';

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

const postIdToSlug = blogPostSlugs;

// Featured posts for internal linking (manually curated key articles)
const featuredPostIds = [
  'virtual-lab-software-guide-2026',           // Comprehensive guide
  'ai-science-tutor-classroom-what-works',     // AI education
  'how-to-choose-virtual-lab-software-school', // Buying guide
  'whimsylabs-wins-techlearning-best-of-bett-2026' // Award/credibility
];

const Blog = (props = {}) => {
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
  const [languagePrefix, setLanguagePrefix] = useState(
    props.language && props.language !== 'en' ? `/${props.language}` : ''
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');

  const postsPerPage = 10; // Set pagination limit
  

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

    // The MPA already embeds every translated summary and publication date.
    // Avoid fetching every article chunk just to display a paginated index.
    if (window.__INITIAL_POSTS__?.length || props.posts?.length) return;

    // A standalone development render still needs to fetch the catalogue.
    const loadBlogPosts = async () => {
      console.log('Blog: Loading posts client-side for language:', language);

      try {
        const blogPosts = await getAllBlogPosts(language);

        if (blogPosts && blogPosts.length > 0) {
          const formattedPosts = blogPosts.map(post => {
            const fallbackPost = fallbackPosts.find(p => p.id === (postIdToSlug[post.id] || post.id));
            return {
              id: postIdToSlug[post.id] || post.id,
              postId: post.id,
              title: post.title,
              content: post.content,
              date: fallbackPost?.date || post.date,
              dateModified: post.dateModified,
              description: post.description
            };
          }).sort((a, b) => new Date(b.date) - new Date(a.date));

          setPosts(formattedPosts);
        } else {
          console.log('Blog: No translated posts found, using fallback');
          setPosts(fallbackPosts);
        }
      } catch (error) {
        console.error('Blog: Error loading posts:', error);
        setPosts(fallbackPosts);
      }

      setLoading(false);
    };

    loadBlogPosts();
  }, [props.posts, props.language]);

  // Preserve the rendered list until the first client render completes.
  const [paginate, setPaginate] = useState(false);
  useEffect(() => { setPaginate(true); }, []);
  
  // Merge translated metadata (title, description) with fallback content for preview cards
  // This ensures translated titles show while content extraction still works
  const postsWithCategories = useMemo(() => {
    const displayPosts = posts.length > 0 ? posts.map(post => {
      const fallbackPost = fallbackPosts.find(fp => fp.id === post.id);
      return {
        ...post,
        content: post.content || (fallbackPost?.title === post.title ? fallbackPost.content : null),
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
  // Hydrate the full HTML list before enabling pagination.
  const currentPosts = !paginate ? filteredPosts : filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  
  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);
  
  // Generate Blog schema markup
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "WhimsyLabs Blog",
    "description": "Virtual laboratory innovations, AI-powered STEM education resources, and teaching guides for science educators",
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
      "dateModified": post.dateModified || post.date,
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
          <div id="main-content" className="blog-container">
            <div className="posts-section">
              <div className="post-box loading-box">
                <div className="loading-spinner"></div>
                <p className="loading-text" role="status">Loading...</p>
              </div>
            </div>
          </div>
        </BubbleContainer>
        <Footer language={currentLanguage} />
      </main>
    );
  }

  return (
    <main className="container-fluid text-center p-0">
      <Helmet>
        <title>WhimsyLabs Blog | Virtual Lab & AI-Powered STEM Education Resources</title>
        <meta name="description" content="Explore expert insights on virtual science labs, AI tutoring, and STEM education innovation. Guides for teachers on virtual chemistry, physics, and biology labs. Award-winning EdTech resources." />
        <meta name="keywords" content="virtual lab software, AI science tutor, STEM education blog, virtual chemistry lab, virtual physics lab, science education resources, EdTech blog" />
        <link rel="canonical" href={`https://whimsylabs.ai${languagePrefix}/blog/`} />
        <script type="application/ld+json">
          {JSON.stringify(blogSchema)}
        </script>
      </Helmet>
      <Header currentLang={currentLanguage} />
      <BubbleContainer speed={50} restrictOverflow={true} bubbleCount={3}>
        <div id="main-content" className="blog-container">
          {/* Full-width header */}
          <header className="blog-header">
            <h1 className="blog-page-title">Virtual Lab & STEM Education Blog | WhimsyLabs</h1>
            <p className="blog-intro">
              Expert insights on virtual laboratories, AI-powered learning, and innovative STEM education. 
              Discover research-backed strategies and practical guides for science educators.
            </p>
          </header>
          
          {/* Full-width Featured Posts Section */}
          {featuredPosts.length > 0 && activeCategory === 'all' && (
            <section className="featured-posts-section" aria-label="Featured articles">
              <h2 className="featured-posts-heading">Featured Articles</h2>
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
              <nav className="blog-categories" aria-label="Blog categories">
                <h2 className="visually-hidden">Filter by Topic</h2>
                <ul className="category-filter-list">
                  {Object.entries(BLOG_CATEGORIES).map(([key, { label }]) => (
                    <li key={key}>
                      <button
                        className={`category-filter-btn ${activeCategory === key ? 'active' : ''}`}
                        onClick={() => setActiveCategory(key)}
                        aria-pressed={activeCategory === key}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              
              <section className="posts-section blog-index" aria-label="Blog posts">
            <h2 className="visually-hidden">
              {activeCategory === 'all' ? 'All Blog Posts' : `${BLOG_CATEGORIES[activeCategory]?.label} Articles`}
            </h2>
            {currentPosts.length === 0 ? (
              <div className="no-posts-message">
                <p>No posts found in this category. <button onClick={() => setActiveCategory('all')} className="link-button">View all posts</button></p>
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
                  ← Previous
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
                  Next →
                </button>
              </div>
            )}
              </section>
            </div>
            {/* End blog-posts-wrapper */}
          
            <div className="sidebar">
              <h2>Blog Posts</h2>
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
