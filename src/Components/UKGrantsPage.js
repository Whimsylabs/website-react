// The UK overview and the grants directory share funder status, dates and eligibility.
import React from 'react';
import GrantsPage from './GrantsPage';

export default function UKGrantsPage({ language = 'en' }) {
  return <GrantsPage language={language} ukOnly />;
}
