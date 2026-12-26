import React, { useEffect, useMemo, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import BlogPreview from './BlogPreview';
import { getAllBlogPosts, fallbackPosts } from '../i18n/blogDataGenerator';
import { translations } from '../i18n/translations';
import restrictions from '../i18n/blogPostLanguageRestrictions.json';
import slugs from '../i18n/blogPostSlugs.json';
import labels from '../i18n/blogIndex.json';
import kidney from '../i18n/kidney.json';
import settings from '../data/blogIndex.json';
import './Journal.css';

// Classify by stable article ID so the filters work in every language.
const topics = {
  teaching: [2, 3, 8, 12, 14, 26, 33, 34, 39, 41, 42, 49, 51, 52, 53, 58],
  labs: [6, 7, 13, 16, 18, 22, 23, 24, 25, 28, 29, 44, 45, 54, 55],
  ai: [4, 5, 9, 10, 19, 20, 27, 35, 36, 37, 40, 43, 46, 56, 57],
  funding: [11, 21, 30, 31, 38, 48, 50],
  news: [1, 15, 17, 32, 47, 59]
};
const bySlug = Object.fromEntries(Object.entries(topics).flatMap(([topic, numbers]) =>
  numbers.map(n => [slugs['post' + n], topic])
));
const { recent, spotlight } = settings;

function Spotlight({ post, prefix, language, t }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="journal-feature" aria-labelledby="feature-title">
      <div>
        <span className="journal-kicker"><span aria-hidden="true">✦</span> {t.featured}</span>
        <h2 id="feature-title">{post.title.replace('Biology Lab:', 'Biology\u00a0Lab:')}</h2>
        <p>{t.intro}</p>
        <div className="journal-links">
          <a href={prefix + '/blog/' + post.id + '/'}>{t.read} <span aria-hidden="true">→</span></a>
          <a href={prefix + '/biology/#kidney'}>{t.explore} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="journal-specimen">
        <img key={String(open)} src={open ? '/labs/kidney/open.webp' : '/labs/kidney/whole.webp'}
          alt={kidney[language].title + ' · ' + (open ? t.dissected : t.whole)} />
        <div role="group" aria-label={kidney[language].title}>
          <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>{t.whole}</button>
          <button type="button" aria-pressed={open} onClick={() => setOpen(true)}>{t.dissected}</button>
        </div>
      </div>
    </section>
  );
}

function Archive({ posts, prefix, language, t }) {
  const [topic, setTopic] = useState('all');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const filtering = topic !== 'all' || !!query;
  const results = posts.filter(post =>
    (topic === 'all' || bySlug[post.id] === topic) &&
    (post.title + ' ' + (post.description || '')).toLowerCase().includes(query)
  );
  const grid = items => (
    <div className="journal-grid">
      {items.map(post => <BlogPreview key={post.id} post={post} prefix={prefix} language={language}
        topic={t[bySlug[post.id]] || t.articles} />)}
    </div>
  );
  return (
    <section aria-label={t.articles}>
      <div className="journal-tools">
        <div className="journal-topics">
          {['all', ...Object.keys(topics)].map(key => (
            <button key={key} type="button" aria-pressed={key === topic} onClick={() => setTopic(key)}>
              {t[key]}
            </button>
          ))}
        </div>
        <label>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
          </svg>
          <input type="search" aria-label={t.search} placeholder={t.search} value={search}
            onChange={event => setSearch(event.target.value)} />
        </label>
      </div>
      <div role="status" className="journal-status">
        {filtering && <>
          {results.length ? t.articles + ' · ' + results.length : t.empty}
          <button type="button" onClick={() => { setTopic('all'); setSearch(''); }}>{t.reset} ×</button>
        </>}
      </div>
      {grid(filtering ? results : results.slice(0, recent))}
      {!filtering && results.length > recent && (
        <details>
          <summary>{t.older} ({results.length - recent})</summary>
          {grid(results.slice(recent))}
        </details>
      )}
    </section>
  );
}

export default function Blog({ language = 'en', posts }) {
  const prefix = language === 'en' ? '' : '/' + language;
  const t = labels[language];
  const meta = translations[language].blog;
  const initial = posts || (typeof window !== 'undefined' && window.__INITIAL_POSTS__);
  const [catalogue, setCatalogue] = useState(fallbackPosts);

  // Static pages embed localised summaries. Only standalone development needs the chunks.
  useEffect(() => {
    if (initial?.length) return;
    let cancelled = false;
    getAllBlogPosts(language).then(items => {
      if (!cancelled && items?.length) {
        setCatalogue(items.map(item => ({ ...item, id: item.slug || slugs[item.id] || item.id }))
          .sort((a, b) => new Date(b.date) - new Date(a.date)));
      }
    }).catch(error => console.error('Could not load blog articles', error));
    return () => { cancelled = true; };
  }, [initial, language]);

  const articles = useMemo(() => (initial?.length ? initial : catalogue)
    .filter(post => !restrictions[post.id] || restrictions[post.id].includes(language)),
  [initial, catalogue, language]);
  const featured = articles.find(post => post.id === slugs[spotlight]);
  return (
    <>
      <Header currentLang={language} />
      <main id="main-content" className="journal">
        <div className="journal-inner">
          <div className="journal-intro">
            <h1>{t.heading}</h1>
            <p>{meta.description}</p>
          </div>
          {featured && <Spotlight post={featured} prefix={prefix} language={language} t={t} />}
          <Archive posts={articles} prefix={prefix} language={language} t={t} />
        </div>
      </main>
      <Footer language={language} />
    </>
  );
}
