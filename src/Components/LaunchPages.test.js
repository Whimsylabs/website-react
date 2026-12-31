import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderToStaticMarkup } from 'react-dom/server.node';
import { HelmetProvider } from 'react-helmet-async';
import { EarlyBird, FreeLabsPage, GradingPage } from './LaunchPages';
import { MarkExample } from './LessonExample';
import DropReplay from './DropReplay';
import LampPreview from './miniLabs/LampPreview';
import BuilderDemo from './BuilderDemo';
import Kidney from './miniLabs/Kidney';
import { mountKidney } from './miniLabs/kidneyScene';
import DisplacementLab from './DisplacementLab';
import student from '../i18n/students.json';
import launch from '../i18n/launch.json';

jest.mock('./Header', () => () => null);
jest.mock('./Footer', () => () => null);
jest.mock('./miniLabs/kidneyScene', () => ({ mountKidney: jest.fn() }));
jest.mock('../i18n', () => ({ getLocalizedPath: (url, lang) => (lang === 'en' ? '' : '/' + lang) + url }));
jest.mock('../utils/audienceEvents', () => ({ trackAudienceEvent: jest.fn() }));

const click = name => fireEvent.click(screen.getByRole('button', { name }));
const change = (role, value) => fireEvent.change(screen.getByRole(role), { target: { value } });

test.each(Object.keys(launch))('exposes localised core content and paths before hydration in %s', lang => {
  const prefix = lang === 'en' ? '' : '/' + lang;
  const html = renderToStaticMarkup(<HelmetProvider>
    <FreeLabsPage language={lang} /><GradingPage language={lang} />
  </HelmetProvider>);
  expect(html).toContain(launch[lang].audit);
  expect(html).toContain('https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-');
  expect(html).toContain(prefix + '/blog/pearson-webinar-vr-assessment-ai-age/');
  expect(html).toContain('https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7');
  expect(html).toContain(launch[lang].free);
  expect(html).toContain(prefix + '/students/water-displacement/#teacher-notes');
  expect(html).toContain(prefix + '/school-pricing/#early-bird');
  expect(html).not.toMatch(/undefined|NaN/);
});

test('the homepage replay can scrub back from the final readings', () => {
  render(<DropReplay language="en" />);
  expect(screen.getAllByText('24.8 mL')).toHaveLength(2);
  change('slider', 1.2);
  expect(screen.queryByText('24.8 mL')).toBeNull();
  change('slider', 5);
  expect(screen.getAllByText('24.8 mL')).toHaveLength(2);
});

test('a gap interrupts the series path while the parallel branch stays powered', () => {
  render(<LampPreview language="en" />);
  expect(screen.getByRole('status')).toHaveTextContent('1.5 V');
  click('Disconnect A');
  expect(screen.getByRole('status')).toHaveTextContent('0 V');
  click('Parallel');
  expect(screen.getByRole('status')).toHaveTextContent('3 V');
});

test('all three promotional tiers carry the right headcount into a pricing enquiry', () => {
  render(<EarlyBird language="en" full />);
  for (const [price, count] of [['£600',30],['£1,000',100],['£1,500',300]]) {
    expect(screen.getByText(price, { selector: '.early-tier strong' }).closest('a')).toHaveAttribute('href', '/contact/?from=school-pricing&pupils=' + count);
  }
});

test('a change to the procedure immediately affects the same pupil preview', () => {
  render(<BuilderDemo language="en" />);
  expect(screen.getByText(/Waiting for more/)).toBeInTheDocument();
  change('slider', 25);
  expect(screen.getByText(/Step complete/)).toBeInTheDocument();
  change('combobox', 35);
  expect(screen.getByText(/Waiting for more/)).toBeInTheDocument();
  change('slider', 40);
  expect(screen.getByText(/Step complete/)).toBeInTheDocument();
});

test('teacher decisions stay with each pupil when comparing attempts', () => {
  render(<MarkExample language="en" />);
  click('1 / 2');
  click(/Check against/);
  expect(screen.getByText(/Suggested mark · 2/)).toBeInTheDocument();
  expect(screen.getByText(/Teacher decision · 1/)).toBeInTheDocument();
  click(/Pupil B/);
  expect(screen.queryByText(/Teacher decision/)).toBeNull();
  click('0 / 2');
  click(/Check against/);
  expect(screen.getByText(/Suggested mark · 0/)).toBeInTheDocument();
  click(/Pupil A/);
  expect(screen.getByText(/Teacher decision · 1/)).toBeInTheDocument();
});

test('the kidney only loads on demand and stays usable if WebGL fails', async () => {
  mountKidney.mockRejectedValueOnce(new Error('WebGL unavailable'));
  render(<Kidney language="en" />);
  expect(mountKidney).not.toHaveBeenCalled();
  click(/Open the kidney/);
  await waitFor(() => expect(mountKidney).toHaveBeenCalledTimes(1));
  click(/Ureter/);
  expect(screen.getByText(/bladder/)).toBeVisible();
  expect(screen.getByRole('img')).toHaveAttribute('src', '/labs/kidney/open.webp');
  click(/Close/);
  expect(screen.getByRole('img')).toHaveAttribute('src', '/labs/kidney/whole.webp');
});

test('the stone volume is invariant under a higher starting level, even for the third sample', () => {
  const complete = jest.fn();
  render(<DisplacementLab copy={student.en.challenges['water-displacement']} onComplete={complete} />);
  change('slider', 60);
  expect(screen.queryByRole('group')).toBeNull();
  change('slider', 100);
  click('40 cm³');
  expect(complete).not.toHaveBeenCalled();
  click('15 cm³');
  click(/Try another/);
  click(/Lower the stone/);
  click('10 cm³');
  click(/Try another/);
  click('+5 mL');
  click(/Lower the stone/);
  click('25 cm³');
  expect(screen.getByText('50 − 25 = 25 cm³')).toBeVisible();
  expect(complete).toHaveBeenCalledTimes(3);
});
