import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChemistrySimulator from './ChemistrySimulator';
import { reading, equivalence } from './miniLabs/titrationCurve';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);

test.each([[0.1, 500], [0.2, 250]])('monotonic pH across the full %s M curve', (c, end) => {
  expect(equivalence(c)).toBe(end);
  expect(reading(0,c)).toBeCloseTo(13);
  expect(reading(end,c)).toBeCloseTo(7);
  for (let i = 1; i <= 600; i++) {
    expect(reading(i,c)).toBeLessThan(reading(i-1,c));
  }
});

test('step through equivalence, change concentration, stop at 30 mL and reset', () => {
  const { container } = render(<HelmetProvider><ChemistrySimulator /></HelmetProvider>);
  const click = name => fireEvent.click(screen.getByRole('button', { name }));
  const status = container.querySelector('output');
  click('Near equivalence');
  expect(status).toHaveTextContent('10.00');
  click(/One drop/);
  expect(status).toHaveTextContent('7.00');
  click(/One drop/);
  expect(status).toHaveTextContent('4.00');
  click(/0.20 M/);
  click('Near equivalence');
  click(/One drop/);
  expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '12.50 mL');
  expect(status).toHaveTextContent('7.00');
  fireEvent.change(screen.getByRole('slider'), { target: { value: '600' } });
  expect(screen.getByRole('button', { name: /One drop/ })).toBeDisabled();
  click('Reset');
  expect(status).toHaveTextContent('13.00');
  expect(screen.getByRole('button', { name: /0.10 M/ })).toHaveAttribute('aria-pressed', 'true');
});
