import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { within } from '@testing-library/react';
import Blog from '../Components/Blog';
import BlogPost from '../Components/BlogPost';

jest.mock('../Components/Header', () => () => null);
jest.mock('../Components/Footer', () => () => null);
jest.mock('../Components/StaticPageHead', () => () => null);
jest.mock('../Components/BubbleContainer', () => ({ children }) => children);

const renderStatic = (element) => {
  const container = document.createElement('div');
  container.innerHTML = renderToStaticMarkup(element);
  return container;
};

test.each([
  ['en', 'Featured Articles', 'All Posts', 'By', 'Continue reading'],
  ['es', 'Artículos destacados', 'Todos los artículos', 'Por', 'Seguir leyendo'],
  ['fr', 'Articles à la une', 'Tous les articles', 'Par', 'Continuer la lecture'],
  ['de', 'Empfohlene Artikel', 'Alle Artikel', 'Von', 'Weiterlesen'],
  ['jp', '注目の記事', 'すべての記事', '著者：', '続きを読む'],
])('%s localizes the blog interface while preserving article content and links', (
  language, featured, allPosts, author, reading
) => {
  const post = {
    id: 'virtual-lab-software-guide-2026',
    title: 'Article title supplied by the content source',
    description: 'Article summary supplied by the content source',
    date: '2026-01-15',
    content: <div><p>Article text supplied by the content source.</p></div>,
  };
  const prefix = language === 'en' ? '' : `/${language}`;
  const listing = renderStatic(<Blog language={language} posts={[post]} />);
  expect(within(listing).getByRole('heading', { name: featured })).toBeTruthy();
  expect(within(listing).getByRole('button', { name: allPosts })).toBeTruthy();
  expect(listing.textContent).toContain(reading);
  expect(listing.textContent).toContain(post.title);
  expect(listing.querySelector('.blog-preview-link')).toHaveAttribute('href', `${prefix}/blog/${post.id}/`);
  expect(listing.textContent).not.toMatch(/blog\.ui\./);
  if (language !== 'en') {
    expect(listing.querySelector('h1').textContent).not.toBe('Virtual Lab & STEM Education Blog | WhimsyLabs');
  }

  const article = renderStatic(
    <BlogPost language={language} slug={post.id} title={post.title}
      description={post.description} date={post.date} content={post.content}
      navigation={{ older: null, newer: null }} />
  );
  expect(article.querySelector('.post-author')).toHaveTextContent(`${author} Dr Marisa French`);
  expect(article.querySelector('.back-to-blog')).toHaveTextContent(allPosts);
  expect(article.querySelector('.back-to-blog')).toHaveAttribute('href', `${prefix}/blog/`);
  expect(article.querySelector('.post-content')).toHaveTextContent('Article text supplied by the content source.');
  expect(article.textContent).not.toMatch(/blog\.ui\./);
});
