import React from 'react';
import { fireEvent, render, within } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import '@testing-library/jest-dom';
import { copy, routes } from '../data/curriculum';
import { CourseQuestions, ALevelScience, IBScience, APScience } from './Curriculum';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./BubbleContainer', () => ({children}) => children);

test.each(Object.keys(copy))('course pages link to localized activities and worksheets in %s', language => {
  const prefix = language === 'en' ? '' : '/' + language;
  for (const Page of [ALevelScience, IBScience, APScience]) {
    const doc = document.createElement('div');
    doc.innerHTML = renderToStaticMarkup(<HelmetProvider><Page language={language}/></HelmetProvider>);
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelectorAll('.course-task')).toHaveLength(3);
    expect(doc.querySelectorAll('video[controls]')).toHaveLength(1);
    expect(doc.querySelectorAll('details')).toHaveLength(3);
    expect(doc.textContent).not.toMatch(/undefined|\[object Object\]/);
    for (const route of Object.values(routes)) {
      expect(doc.querySelector('a[href="'+prefix+route+'/"]')).not.toBeNull();
    }
    for (const slug of ['microscopy','circuits','titration']) {
      expect(doc.querySelector('a[href="'+prefix+'/free-virtual-labs/#'+slug+'"]')).not.toBeNull();
    }
  }
});

test.each([
  ['gcse', ['40×', '22.50 mL', '3 g/cm³']],
  ['alevel', ['0.0800 M', '15%', '5 Ω']],
  ['ib', ['0.30 A', '12.5 mL', '1 mm²']],
  ['ap', ['pH 7', '× ½', '0.60 A']],
])('%s checks each prediction independently', (course, expected) => {
  const { container } = render(<CourseQuestions course={course} language="en"/>);
  container.querySelectorAll('article').forEach((el, i) => {
    const task = within(el);
    const correct = task.getByRole('button', { name: expected[i] });
    fireEvent.click(task.getAllByRole('button').find(btn => btn !== correct));
    expect(task.getByRole('status')).toHaveTextContent('Try again');
    fireEvent.click(correct);
    expect(task.getByRole('status')).toHaveTextContent('Correct');
  });
  expect(container.querySelectorAll('[aria-pressed=true]')).toHaveLength(3);
});
