import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';
import ArmourersGrantPage from './ArmourersGrantPage';
import BritishScienceWeekGrantPage from './BritishScienceWeekGrantPage';
import CanadaGrantsPage from './CanadaGrantsPage';
import ErasmusGrantPage from './ErasmusGrantPage';
import EUGrantsPage from './EUGrantsPage';
import InclusiveMainstreamFundGrantPage from './InclusiveMainstreamFundGrantPage';
import JapanEducationGrantPage from './JapanEducationGrantPage';
import RoyalSocietyGrantPage from './RoyalSocietyGrantPage';
import ScienceCommunityGrantPage from './ScienceCommunityGrantPage';
import UKSchoolFundingGrantPage from './UKSchoolFundingGrantPage';
import USGrantsPage from './USGrantsPage';

jest.mock('./SchoolGrantPage', () => ({ children }) => children);
jest.mock('./InternationalGrantsPage', () => ({ children }) => children);
jest.mock('../config.js', () => ({ config: { formScriptUrl: 'https://sheet.example/exec' } }), { virtual: true });

const originalFetch = global.fetch;
afterEach(() => { global.fetch = originalFetch; });

test.each([
  ['armourers_grant_page', ArmourersGrantPage],
  ['british_science_week_grant_page', BritishScienceWeekGrantPage],
  ['canada_grants_page', CanadaGrantsPage],
  ['erasmus_grant_page', ErasmusGrantPage],
  ['eu_grants_page', EUGrantsPage],
  ['imf_grant_page', InclusiveMainstreamFundGrantPage],
  ['japan_education_grant_page', JapanEducationGrantPage],
  ['royal_society_grant_page', RoyalSocietyGrantPage],
  ['science_community_grant_page', ScienceCommunityGrantPage],
  ['uk_school_funding_page', UKSchoolFundingGrantPage],
  ['us_grants_page', USGrantsPage],
])('%s preserves a rejected enquiry and sends the complete retry only to Sheets', async (source, Page) => {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: true, text: async () => '{"success":false}' })
    .mockResolvedValueOnce({ ok: true, text: async () => '{"result":"success","row":12}' });
  const { container } = render(<Page />);
  const form = container.querySelector('form');
  const extras = {};
  for (const field of form.querySelectorAll('[name]')) {
    const value = field.options ? field.options[1].value :
      field.type === 'date' ? '2027-02-15' : field.name === 'email' ? 'teacher@example.org' : 'Test ' + field.name;
    fireEvent.change(field, { target: { value } });
    if (!['email', 'name', 'school', 'message'].includes(field.name)) extras[field.name] = value;
  }

  const message = form.elements.namedItem('message');
  const button = form.querySelector('[type=submit]');
  fireEvent.submit(form);
  expect(button).toBeDisabled();
  await waitFor(() => expect(button).toBeEnabled());
  expect(message).toHaveValue('Test message');
  fireEvent.submit(form);
  await waitFor(() => expect(message).toHaveValue(''));
  expect(fetch.mock.calls.map(([url]) => url)).toEqual(Array(2).fill('https://sheet.example/exec'));
  const request = fetch.mock.calls[1][1];
  expect(request.referrerPolicy).toBe('no-referrer');
  const row = Object.fromEntries(request.body);
  expect(row).toMatchObject({ ...extras, formType: 'general', source, email: 'teacher@example.org' });
  expect(row.message).toContain(row.subject);
  expect(row.message).toContain('Test message');
  for (const value of Object.values(extras)) expect(row.message).toContain(value);
});
