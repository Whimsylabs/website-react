import launch from '../i18n/launch.json';
import journeys from '../i18n/journeys.json';
import React, { useEffect, useState } from 'react';
// Removed React Router - using direct HTML links
import { Helmet } from 'react-helmet-async';
import './Blog.css';
import BubbleContainer from './BubbleContainer';
import Header from './Header';
import Footer from './Footer';
import restrictions from '../i18n/blogPostLanguageRestrictions.json';
import { getBlogPostTranslation, fallbackPosts, formatPostDate } from '../i18n/blogDataGenerator';
import { getLocalizedPath } from '../i18n';
import { withLazyImages, lazyImageHtml } from '../utils/lazyImages';
import bettTour from "../i18n/bettTour.json";
import blogPostSlugs from '../i18n/blogPostSlugs.json';

// Mapping from old slugs to new post IDs
// Slug -> post ID, derived from the shared source of truth so this can never
// drift from build.js / generate-blog-data.js.
const slugToPostId = Object.fromEntries(
  Object.entries(blogPostSlugs).map(([id, slug]) => [slug, id])
);

const BlogPost = (props = {}) => {
  const { language = 'en', slug } = props;
  const [loaded, setLoaded] = useState(null);
  const ready = Boolean(props.content);
  // The static site supplies the article on first render. A plain development
  // server has no pre-rendered route, so it still needs the asynchronous loader.
  useEffect(() => {
    if (ready || !slug) return;
    let active = true;
    getBlogPostTranslation(language, slugToPostId[slug] || slug).then(data => {
      if (active) setLoaded({ ...data, slug, language });
    });
    return () => { active = false; };
  }, [ready, slug, language]);

  const post = ready ? props : loaded?.slug === slug && loaded?.language === language ? loaded : null;

  // Client-side loading and error states
  if (!post && slug) {
    return (
      <main className="container-fluid text-center p-0">
        <Header currentLang={language} />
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
        <Footer language={language} />
      </main>
    );
  }

  if (!post?.content) {
    return (
      <main className="container-fluid text-center p-0">
        <Header currentLang={language} />
        <BubbleContainer speed={50} restrictOverflow={true} bubbleCount={3}>
          <div id="main-content" className="blog-container">
            <div className="posts-section">
              <div className="post-box not-found-box">
                <h1>Post Not Found</h1>
                <p>Sorry, the blog post you're looking for doesn't exist.</p>
                <a href={getLocalizedPath("/blog/", language)} className="btn-primary post-nav-button">Back to Blog</a>
              </div>
            </div>
          </div>
        </BubbleContainer>
        <Footer language={language} />
      </main>
    );
  }

  const posts = fallbackPosts.filter(item => !restrictions[item.slug] || restrictions[item.slug].includes(language));
  const index = posts.findIndex(item => item.slug === slug);
  const next = index > 0 ? posts[index - 1] : null;
  const previous = index >= 0 ? posts[index + 1] : null;
  return renderBlogPost({ ...post, id: slugToPostId[slug] || slug }, next, previous,
    value => formatPostDate(value, language), language);
};

// Separate render function for reusability
// Contextual links from every post to the product pages (internal linking:
// high-ranking posts were previously dead ends with no route to features/contact)
const PRACTICAL_GUIDES = {
  [blogPostSlugs.post4]: ['experiment-builder', 'builder'],
  [blogPostSlugs.post56]: ['practical-skills-assessment', 'assessment'],
  [blogPostSlugs.post57]: ['students/titration', 'titrate'],
  [blogPostSlugs.post58]: ['students/circuits', 'circuits'],
  'virtual-chemistry-lab-teachers-guide': ['students/titration', 'titrate'],
  'virtual-physics-lab-simulations-teach': ['students/circuits', 'circuits'],
  'virtual-biology-lab-dissections-microscopy': ['practical-skills-assessment', 'assessment'],
  'vr-headsets-vs-chromebooks-cost-per-student': ['school-pricing', 'pricing'],
  'how-to-choose-virtual-lab-software-school': ['practical-skills-assessment', 'assessment'],
  'virtual-lab-software-guide-2026': ['experiment-builder', 'builder'],
};

const POST_CTA_TEXT = {
  en: { lead: 'Want to see what your students could do in a WhimsyLabs virtual lab?', features: 'Explore the features', demo: 'Book a free demo' },
  de: { lead: 'Möchten Sie sehen, was Ihre Schüler in einem virtuellen WhimsyLabs-Labor erreichen können?', features: 'Funktionen entdecken', demo: 'Kostenlose Demo buchen' },
  es: { lead: '¿Quiere ver lo que sus estudiantes podrían hacer en un laboratorio virtual de WhimsyLabs?', features: 'Descubra las funciones', demo: 'Reserve una demo gratuita' },
  fr: { lead: 'Envie de découvrir ce que vos élèves pourraient faire dans un laboratoire virtuel WhimsyLabs ?', features: 'Découvrir les fonctionnalités', demo: 'Réserver une démo gratuite' },
  ja: { lead: 'WhimsyLabsのバーチャルラボで生徒たちが何をできるか、ご覧になりませんか？', features: '機能を見る', demo: '無料デモを予約' },
};
POST_CTA_TEXT.jp = POST_CTA_TEXT.ja;

const articleLinks = {
  en: ['Older post', 'All posts', 'Newer post'],
  es: ['Artículo anterior', 'Todos los artículos', 'Artículo siguiente'],
  fr: ['Article précédent', 'Tous les articles', 'Article suivant'],
  de: ['Älterer Beitrag', 'Alle Beiträge', 'Neuerer Beitrag'],
  jp: ['前の記事', '記事一覧', '次の記事']
};

function renderBlogPost(post, nextPost, prevPost, formatDate, language) {
  const lang = language === 'ja' ? 'jp' : language;
  const [older, all, newer] = articleLinks[lang] || articleLinks.en;
  const bett = bettTour[lang] || bettTour.en;
  const visitorGuide = post.slug === blogPostSlugs.post59;
  const earlierBett = [blogPostSlugs.post1, blogPostSlugs.post15, blogPostSlugs.post17].includes(post.slug);
  const guide = PRACTICAL_GUIDES[post.slug];
  const next = journeys[language === 'ja' ? 'jp' : language];
  const cta = POST_CTA_TEXT[language] || POST_CTA_TEXT.en;
  return (
    <main className="container-fluid text-center p-0">
      <Helmet>
        <title>{post.title} | WhimsyLabs Blog</title>
        <meta name="description" content={post.description} />
        {post.keywords && (
          <meta name="keywords" content={Array.isArray(post.keywords) ? post.keywords.join(', ') : post.keywords} />
        )}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={`https://whimsylabs.ai${getLocalizedPath(`/blog/${post.slug || post.id}/`, language)}`} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.date} />
        {post.dateModified && <meta property="article:modified_time" content={post.dateModified} />}
      </Helmet>
      <Header currentLang={language} />
      <BubbleContainer speed={50} restrictOverflow={true} bubbleCount={3}>
        <div id="main-content" className="blog-container">
          <div className="posts-section single-post">
            <div className="post-box" id={`post-${post.slug || post.id}`}>
              <h1 className="post-title">{post.title}</h1>
              <div className="post-meta">
                <div className="post-meta-left">
                  <time className="post-date" dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.dateModified && <time className="post-date" dateTime={post.dateModified}>
                    {launch[lang].updated} {formatDate(post.dateModified)}
                  </time>}
                  <span className="post-author">
                    By <a href="https://www.linkedin.com/in/drmarisafrench/" target="_blank" rel="noopener noreferrer">Dr Marisa French</a>
                  </span>
                </div>
              </div>
              {/* Lazy-load post images below the first (the hero stays eager for LCP) */}
              {typeof post.content === 'string'
                ? <div className="post-content" dangerouslySetInnerHTML={{ __html: lazyImageHtml(post.content) }} />
                : <div className="post-content">{withLazyImages(post.content)}</div>}

              <div className="post-cta">
                <p className="post-cta-lead">{visitorGuide ? bett.when + " · ExCeL London" : cta.lead}</p>
                <div className="post-cta-links">
                  {visitorGuide ? (
                    <a href={getLocalizedPath("/bett/", language)} className="post-nav-button">{bett.guide} · SM72</a>
                  ) : earlierBett ? (
                    <a href={getLocalizedPath("/blog/" + blogPostSlugs.post59 + "/", language)} className="post-nav-button">{bett.visitGuide}</a>
                  ) : guide ? (
                    <a href={getLocalizedPath('/' + guide[0] + '/', language)} className="post-nav-button">{next[guide[1]]}</a>
                  ) : (
                    <a href={getLocalizedPath("/features/", language)} className="post-nav-button">{cta.features}</a>
                  )}
                  {visitorGuide ? (
                    <a href={getLocalizedPath("/bett/", language) + "#meet"} className="post-nav-button">{bett.meet.title}</a>
                  ) : (
                    <a href={getLocalizedPath("/school-trial/", language) + '?from=blog'} className="post-nav-button">{next.trial}</a>
                  )}
                </div>
              </div>

              <div className="post-navigation">
                <div className="post-nav-links">
                  {prevPost && (
                    <a href={getLocalizedPath(`/blog/${prevPost.id || prevPost.slug}/`, language)} className="post-nav-button prev-post">
                      &larr; {older}
                    </a>
                  )}
                  
                  <a href={getLocalizedPath("/blog/", language)} className="post-nav-button back-to-blog">
                    {all}
                  </a>
                  
                  {nextPost && (
                    <a href={getLocalizedPath(`/blog/${nextPost.id || nextPost.slug}/`, language)} className="post-nav-button next-post">
                      {newer} &rarr;
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </BubbleContainer>
      <Footer language={language} />
    </main>
  );
}

export default BlogPost;
