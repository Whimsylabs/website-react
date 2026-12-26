import React from 'react';
import { firstBlogImage } from './firstBlogImage';
import { labFigure } from '../i18n/labFigure';
import { withLazyImages } from './lazyImages';

test('a linked image inside a fragment precedes a later figure', () => {
  const post = <><p>Intro</p><a href="/bett/"><img src="/stand.webp" alt="Stand" /></a>
    {labFigure('coach', 'en')}</>;
  expect(firstBlogImage(post)).toEqual({ src: '/stand.webp', alt: 'Stand' });
});

test('translated screenshots keep their descriptions and load in reading order', () => {
  const fields = withLazyImages([labFigure('bench', 'es'), labFigure('trial', 'es')]);
  const image = firstBlogImage(fields);
  expect(image.src).toBe('/images/blog-labs/bench.webp');
  expect(image.alt).toContain('pipetas');
  const [first, second] = fields.map(figure => React.Children.toArray(figure.props.children)[0]);
  expect(first.props.loading).toBeUndefined();
  expect(second.props.loading).toBe('lazy');
});

test('no preview is returned for text-only content', () => {
  expect(firstBlogImage(<p>Only words</p>)).toBeNull();
});
