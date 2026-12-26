import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import PageHead from './PageHead';

function renderHead() {
  return render(
    <HelmetProvider>
      <PageHead>
        <title>Development title</title>
        <meta name="description" content="Development description" />
      </PageHead>
    </HelmetProvider>
  );
}

afterEach(() => {
  delete window.__INITIAL_ROUTE__;
  document.head.querySelectorAll('title, meta[name="description"]').forEach(tag => tag.remove());
});

test('a generated route keeps the build metadata after mounting', async () => {
  window.__INITIAL_ROUTE__ = '/jp/chemistry/';
  document.title = 'バーチャル化学実験室';
  const tag = document.createElement('meta');
  tag.name = 'description';
  tag.content = '中和滴定の練習';
  document.head.appendChild(tag);
  renderHead();
  await new Promise(resolve => requestAnimationFrame(resolve));
  expect(document.title).toBe('バーチャル化学実験室');
  expect([...document.head.querySelectorAll('meta[name="description"]')]).toEqual([tag]);
});

test('the development shell still receives page metadata', async () => {
  renderHead();
  await waitFor(() => expect(document.title).toBe('Development title'));
  expect(document.head.querySelector('meta[name="description"]').content).toBe('Development description');
});
