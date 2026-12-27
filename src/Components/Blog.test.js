import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import Blog from './Blog';
import slugs from '../i18n/blogPostSlugs.json';
import labels from '../i18n/blogIndex.json';
import restricted from '../i18n/blogPostLanguageRestrictions.json';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('../i18n/blogDataGenerator', () => ({ fallbackPosts: [], formatPostDate: date => date }));

const posts = [
  ...Array.from({ length: 9 }, (_, index) => ({ id: slugs['post' + (index + 1)], title: 'Article ' + index })),
  { id: slugs.post28, title: 'Biologie', description: 'Microscopie' }
].map(post => ({ ...post, date: '2026-01-01', previewImage: { src: '/image.webp', alt: post.title } }));

function showBlog(language) {
  render(<HelmetProvider><Blog language={language} posts={posts} /></HelmetProvider>);
}

test.each(Object.keys(labels))('features the local guide and links older articles in %s', language => {
  showBlog(language);
  const prefix = language === 'en' ? '' : '/' + language;
  const t = labels[language];
  expect(screen.getByRole('link', { name: t.read })).toHaveAttribute('href', prefix + '/blog/' + slugs.post28 + '/');
  expect(screen.getByRole('link', { name: t.explore })).toHaveAttribute('href', prefix + '/students/virtual-kidney-dissection/');
  const whole = screen.getByRole('button', { name: t.whole });
  fireEvent.click(whole);
  expect(whole).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: t.dissected })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getAllByRole('article', { hidden: true })).toHaveLength(posts.length);
});

test('combines topic and search across the full archive, then resets both', () => {
  showBlog('fr');
  const t = labels.fr;
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: '  MICRO  ' } });
  expect(screen.getAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: t.ai }));
  expect(screen.getByText(t.empty)).toBeVisible();
  fireEvent.click(screen.getByText(t.reset, { exact: false }));
  expect(input).toHaveValue('');
  expect(screen.getByRole('button', { name: t.all })).toHaveAttribute('aria-pressed', 'true');
});

test('excludes restricted posts from a translated archive', () => {
  const id = Object.keys(restricted).find(slug => !restricted[slug].includes('fr'));
  const listing = [...posts, { id, title: 'Restricted article' }];
  render(<HelmetProvider><Blog language="fr" posts={listing} /></HelmetProvider>);
  expect(screen.queryByText('Restricted article')).toBeNull();
});
