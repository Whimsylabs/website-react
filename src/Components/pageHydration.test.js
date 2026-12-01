import React, { act } from 'react';
import { renderToString } from 'react-dom/server.node';
import { hydrateRoot } from 'react-dom/client';
import { fireEvent, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import App from '../App';
import Blog from './Blog';
import BlogPost from './BlogPost';
import BlogPreview from './BlogPreview';
import * as LatestPost from './blog/Post55';
import generatedBlogData from '../i18n/blogData.generated';
import SchemaMarkup from './SchemaMarkup';
import { getAllBlogPosts, getBlogPostTranslation } from '../i18n/blogDataGenerator';
import blogPostSlugs from '../i18n/blogPostSlugs.json';
import { formatBlogDate } from '../utils/formatBlogDate';

jest.mock('./Header', () => () => <header>Navigation</header>);
jest.mock('./Footer', () => () => <footer>Footer</footer>);
jest.mock('./BubbleContainer', () => ({ children }) => <section>{children}</section>);
jest.mock('./SchemaMarkup', () => jest.fn(() => null));
jest.mock('../i18n/blogDataGenerator', () => ({
  getAllBlogPosts: jest.fn(),
  getBlogPostTranslation: jest.fn()
}));

const ActualHeader = jest.requireActual('./Header').default;
let hydratedRoot;
let host;

beforeEach(() => {
  jest.clearAllMocks();
  window.history.replaceState({}, '', '/');
  window.scrollTo = jest.fn();
});

afterEach(async () => {
  if (hydratedRoot) await act(async () => { hydratedRoot.unmount(); });
  hydratedRoot = null;
  host?.remove();
  host = null;
  delete window.__INITIAL_ROUTE__;
  delete window.__INITIAL_BLOG_POST__;
  delete window.__INITIAL_POSTS__;
});

function renderStaticContent(content) {
  const canUseDOM = HelmetProvider.canUseDOM;
  HelmetProvider.canUseDOM = false;
  try {
    return renderToString(<HelmetProvider>{content}</HelmetProvider>);
  } finally {
    HelmetProvider.canUseDOM = canUseDOM;
  }
}

function staticHost(content) {
  host = document.createElement('div');
  host.innerHTML = renderStaticContent(content);
  document.body.appendChild(host);
  return host;
}

test('a static page retains its built title and does not add legacy schema', async () => {
  window.__INITIAL_ROUTE__ = '/services';
  window.history.replaceState({}, '', '/services/');
  document.title = 'Route-specific title from the static build';
  render(<App />);
  await act(async () => { await new Promise(resolve => requestAnimationFrame(resolve)); });
  expect(document.title).toBe('Route-specific title from the static build');
  expect(SchemaMarkup).not.toHaveBeenCalled();
});

test('a blog article hydrates its existing content and adjacent links without a loading replacement', async () => {
  const initialPost = {
    slug: blogPostSlugs.post1,
    language: 'en',
    title: 'Static article',
    description: 'An article rendered at build time.',
    date: '2026-12-01',
    content: '<p>Article text remains readable while the page starts.</p>',
    navigation: { newer: null, older: { slug: blogPostSlugs.post2 } }
  };
  window.history.replaceState({}, '', `/blog/${initialPost.slug}/`);
  window.__INITIAL_ROUTE__ = `/blog/${initialPost.slug}`;
  window.__INITIAL_BLOG_POST__ = initialPost;
  staticHost(<BlogPost {...initialPost} />);
  const article = host.querySelector('.post-content');
  const onRecoverableError = jest.fn();

  await act(async () => {
    hydratedRoot = hydrateRoot(host, <App />, { onRecoverableError });
  });

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(host.querySelector('.post-content')).toBe(article);
  expect(host.querySelector('.loading-box')).toBeNull();
  expect(host.querySelector('.post-date')).toHaveTextContent('1 December 2026');
  expect(host.querySelector('.prev-post')).toHaveAttribute('href', `/blog/${blogPostSlugs.post2}/`);
  expect(host.querySelector('.next-post')).toBeNull();
  expect(getBlogPostTranslation).not.toHaveBeenCalled();
});

test('the complete static blog list hydrates before interactive pagination starts', async () => {
  const posts = Array.from({ length: 12 }, (_, index) => ({
    id: `article-${index + 1}`,
    title: `Article ${index + 1}`,
    date: '2026-12-01',
    description: 'A science teaching article.',
    content: null
  }));
  window.__INITIAL_POSTS__ = posts;
  getAllBlogPosts.mockResolvedValue(posts);
  staticHost(<Blog language="en" posts={posts} />);
  expect(host.querySelectorAll('.blog-preview-article')).toHaveLength(12);
  const firstArticle = host.querySelector('.blog-preview-article');
  const onRecoverableError = jest.fn();

  await act(async () => {
    hydratedRoot = hydrateRoot(host, <HelmetProvider><Blog language="en" /></HelmetProvider>, { onRecoverableError });
  });

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(host.querySelector('.blog-preview-article')).toBe(firstArticle);
  expect(host.querySelectorAll('.blog-preview-article')).toHaveLength(10);
  fireEvent.click(screen.getByRole('button', { name: /Next/ }));
  expect(host.querySelectorAll('.blog-preview-article')).toHaveLength(2);
  expect(screen.getByRole('heading', { name: 'Article 11' })).toBeInTheDocument();
});

test('the header renders the supplied page language before browser effects run', () => {
  const html = renderToString(<ActualHeader language="de" />);
  expect(html).toContain('language-code">DE</span>');
  expect(html).toContain('Current: Deutsch');
});

test('publication dates use the page locale and a fixed timezone', () => {
  expect(formatBlogDate('2026-12-01', 'en')).toBe('1 December 2026');
  expect(formatBlogDate('2026-12-01', 'de')).toBe('1. Dezember 2026');
});

test.each([
  ['/audio/blog/en/post1.mp3', true],
  [null, false]
])('a static article offers playback only for a verified recording (%s)', (audioSrc, hasPlayback) => {
  const html = renderStaticContent(
    <HelmetProvider>
      <BlogPost
        slug={blogPostSlugs.post1}
        title="Article with optional audio"
        content="<p>Article content.</p>"
        date="2026-12-01"
        language="en"
        audioSrc={audioSrc}
      />
    </HelmetProvider>
  );
  expect(html.includes('aria-label="Listen to article"')).toBe(hasPlayback);
});


test('a localized blog keeps its curated static metadata after client effects settle', async () => {
  const posts = [{ id: 'article-test', title: 'Article de science', description: 'Ressources pour les enseignants.', date: '2026-12-01', content: null }];
  window.history.replaceState({}, '', '/fr/blog/');
  window.__INITIAL_ROUTE__ = '/fr/blog';
  window.__INITIAL_POSTS__ = posts;
  getAllBlogPosts.mockResolvedValue(posts);
  document.title = 'Ressources scientifiques pour les enseignants | WhimsyLabs';
  const description = document.createElement('meta');
  description.name = 'description';
  description.content = 'Description française préparée dans le document statique.';
  document.head.appendChild(description);

  try {
    render(<App />);
    await act(async () => { await new Promise(resolve => requestAnimationFrame(resolve)); });
    expect(document.title).toBe('Ressources scientifiques pour les enseignants | WhimsyLabs');
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelector('meta[name="description"]')).toBe(description);
    expect(description.content).toBe('Description française préparée dans le document statique.');
  } finally {
    description.remove();
  }
});


test('a real article teaser with an internal link hydrates as one valid card link', async () => {
  const post = { ...LatestPost, id: LatestPost.slug };
  staticHost(<BlogPreview post={post} languagePrefix="/fr" />);
  const originalCard = host.querySelector('.blog-preview-article');
  const onRecoverableError = jest.fn();

  await act(async () => {
    hydratedRoot = hydrateRoot(host, <HelmetProvider><BlogPreview post={post} languagePrefix="/fr" /></HelmetProvider>, { onRecoverableError });
  });

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(host.querySelector('.blog-preview-article')).toBe(originalCard);
  expect(host.querySelectorAll('a')).toHaveLength(1);
  expect(host.querySelector('a')).toHaveAttribute('href', `/fr/blog/${LatestPost.slug}/`);
  expect(host.querySelector('.post-preview-content')).toHaveTextContent('Meta withdrew its commercial education platform');
});

test('the latest article keeps its published French date when preview content loads', async () => {
  const published = generatedBlogData.fr.find(post => post.slug === LatestPost.slug);
  const posts = [{ ...published, id: published.slug, content: null }];
  window.history.replaceState({}, '', '/fr/blog/');
  window.__INITIAL_ROUTE__ = '/fr/blog';
  window.__INITIAL_POSTS__ = posts;
  // The component's older date must not overwrite the date already published
  // in the static listing and article documents.
  getAllBlogPosts.mockResolvedValue([{ ...LatestPost, id: LatestPost.slug, postId: 'post55' }]);
  staticHost(<Blog language="fr" posts={posts} />);
  const originalCard = host.querySelector('.blog-preview-article');
  const expectedDate = formatBlogDate(published.date, 'fr');
  expect(originalCard.querySelector('.post-date')).toHaveTextContent(expectedDate);
  const onRecoverableError = jest.fn();

  await act(async () => {
    hydratedRoot = hydrateRoot(host, <App />, { onRecoverableError });
  });

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(host.querySelector('.blog-preview-article')).toBe(originalCard);
  expect(host.querySelector('.post-date')).toHaveTextContent(expectedDate);
  expect(host.querySelector('.post-preview-content')).toHaveTextContent('Meta withdrew its commercial education platform');
  expect(host.querySelector('.post-title')).toHaveTextContent(published.title);
});
