import React from 'react';
import { Helmet } from 'react-helmet-async';

// Each published route already owns a complete, validated head. Keep the
// build's titles, descriptions and schemas when React attaches interactivity.
// Helmet still collects page metadata during SSR and supports the dev server.
export default function StaticPageHead(props) {
  const isStaticDocument = typeof window !== 'undefined' &&
    typeof window.__INITIAL_ROUTE__ === 'string';
  return isStaticDocument ? null : <Helmet {...props} />;
}
