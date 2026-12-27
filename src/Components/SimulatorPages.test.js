import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import '@testing-library/jest-dom';
import { PhysicsSimulator, KidneyDissection } from './SimulatorPages';
import FreeLabDirectory from './FreeLabDirectory';
import LessonPlanner from './LessonPlanner';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
const click = name => fireEvent.click(screen.getByRole('button', { name }));
const change = (el, value) => fireEvent.change(el, { target: { value } });

test('the circuit records readings independently of later changes', () => {
  const { container } = render(<HelmetProvider><PhysicsSimulator /></HelmetProvider>);
  const output = container.querySelector('output');
  expect(output).toHaveTextContent('0.15 A');
  click(/Save a reading/);
  click('Disconnect A');
  expect(output).toHaveTextContent('0 A');
  click('Parallel');
  expect(output).toHaveTextContent('0.3 A');
  change(screen.getByRole('slider'), '5');
  expect(output).toHaveTextContent('0.5 A');
  expect(screen.getByRole('table')).toHaveTextContent('0.15 A');
  click('Clear readings');
  expect(screen.queryByRole('table')).toBeNull();
  expect(container.querySelectorAll('video[controls][preload="none"]')).toHaveLength(2);
});

test('kidney quiz gives feedback and cycles through all four structures', () => {
  render(<HelmetProvider><KidneyDissection /></HelmetProvider>);
  click('Medulla');
  expect(screen.getByText(/Look again/)).toBeVisible();
  ['Ureter', 'Cortex', 'Renal pelvis', 'Medulla'].forEach((part, i) => {
    click(part);
    click(i === 3 ? /Try again/ : /Next question/);
  });
  expect(screen.getByText(/1 \/ 4/)).toBeVisible();
});

test('filters combine and reset even if there are no matches', () => {
  render(<HelmetProvider><FreeLabDirectory /></HelmetProvider>);
  const [stage, time] = screen.getAllByRole('combobox');
  change(time, '5');
  expect(screen.getAllByRole('article')).toHaveLength(1);
  change(stage, 'senior');
  expect(screen.getByText(/No matching labs/)).toBeVisible();
  click(/×/);
  expect(screen.getAllByRole('article')).toHaveLength(5);
});

test('print selects one sheet and restores the original answer state', () => {
  const { container } = render(<LessonPlanner language="en" />);
  const states = [];
  const print = jest.spyOn(window, 'print').mockImplementation(() => {
    states.push(container.querySelector('.lesson-selected details').open);
  });
  try {
    const sheet = container.querySelector('#kidney');
    const [pupil, teacher] = sheet.querySelectorAll('button');
    sheet.querySelector('details').open = true;
    fireEvent.click(pupil);
    expect(sheet.querySelector('details').open).toBe(true);
    fireEvent.click(teacher);
    expect(states).toEqual([false, true]);
    expect(container.querySelector('.lesson-selected')).toBeNull();
  } finally { print.mockRestore(); }
});
