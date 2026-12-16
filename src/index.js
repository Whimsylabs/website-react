import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { fallbackPosts, getBlogPostTranslation } from './i18n/blogDataGenerator';
import postSlugs from './i18n/blogPostSlugs.json';
import reportWebVitals from './reportWebVitals';
const rootElement = document.getElementById('root');

// A generated article is already readable. Load its local JSX chunk first so
// React attaches to the article instead of briefly replacing it with a spinner.
async function startSite() {
  const route = window.__INITIAL_ROUTE__ || '';
  const match = route.match(/\/blog\/([^/]+)\/?$/);
  let initialPost;
  if (match && rootElement.querySelector('.post-content')) {
    const id = Object.keys(postSlugs).find(key => postSlugs[key] === match[1]);
    if (id) {
      const language = window.__INITIAL_LANGUAGE__ || 'en';
      // The static generator takes English JSX from Components/blog/PostN.
      // Some older English translation modules have a different title and body.
      initialPost = language === 'en'
        ? fallbackPosts.find(post => post.slug === match[1])
        : await getBlogPostTranslation(language, id);
      if (!initialPost?.content || (language !== 'en' && initialPost.language !== language)) {
        console.warn('Article translation failed to load. Keeping the static page.');
        return;
      }
      const date = document.querySelector('meta[property="article:published_time"]')?.content;
      if (date) initialPost = { ...initialPost, date };
    }
  }
  const app = <React.StrictMode><App initialPost={initialPost} /></React.StrictMode>;
  if (rootElement.hasChildNodes()) ReactDOM.hydrateRoot(rootElement, app);
  else ReactDOM.createRoot(rootElement).render(app);
}

startSite();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
