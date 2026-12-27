import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { render, fireEvent, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import VirtualMicroscope from './VirtualMicroscope';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);

function setup() {
  const { container } = render(<HelmetProvider><VirtualMicroscope /></HelmetProvider>);
  return {
    bench: within(container.querySelector('.slide-bench')),
    quiz: within(container.querySelector('.sim-quiz')),
    field: container.querySelector('.slide-field'),
  };
}

test('the split stage moves both samples and resets zoom, light and focus', () => {
  const { field, bench } = setup();
  const button = name => fireEvent.click(bench.getByRole('button', { name }));
  const change = (name,value) => fireEvent.change(bench.getByLabelText(name), { target:{value} });
  const [onion,potato] = field.querySelectorAll('.slide-layer');
  change('Move the divider', 25);
  expect(potato.style.clipPath).toContain('25%');
  const original = onion.firstChild.style.transform;
  fireEvent.keyDown(field, { key: 'ArrowLeft' });
  expect(onion.firstChild.style.transform).not.toEqual(original);
  expect(onion.firstChild.style.transform).toEqual(potato.firstChild.style.transform);
  button('10×');
  expect(bench.getByText('100×')).toBeVisible();
  change('Focus', 0);
  expect(bench.getByText(/Adjust focus/)).toBeVisible();
  change('Light', 5);
  expect(bench.getByText(/Turn up the light/)).toBeVisible();
  button('Reset');
  expect(onion.firstChild.style.transform).toEqual(original);
  expect(bench.getByLabelText('Focus')).toHaveValue('50');
  expect(bench.getByLabelText('Light')).toHaveValue('65');
});

test('identify a mystery specimen then start another round', () => {
  const { bench, field } = setup();
  fireEvent.click(bench.getByRole('button', { name: 'Mystery slide' }));
  const buttons = within(bench.getByText('Which slide is this?').parentElement);
  const choices = buttons.getAllByRole('button');
  const right = field.querySelector('img').src.includes('onion') ? 0 : 1;
  fireEvent.click(choices[1-right]);
  expect(buttons.getByText(/Look again/)).toBeVisible();
  fireEvent.click(choices[right]);
  fireEvent.click(buttons.getByText(/Another slide/));
  expect(bench.queryByText(/You found it/)).toBeNull();
});

test('the objective quiz gives a worked result', () => {
  const { quiz } = setup();
  fireEvent.click(quiz.getByText('4×'));
  expect(quiz.getByText(/10 × 4 = 40×/)).toBeVisible();
  fireEvent.click(quiz.getByText('10×'));
  expect(quiz.getByText(/10 × 10 = 100×/)).toBeVisible();
});
