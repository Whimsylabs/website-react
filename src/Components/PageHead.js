import React from 'react';
import { Helmet } from 'react-helmet-async';
import { isServerRendered } from '../hydration';

// The build already merged these declarations with the route's SEO metadata.
// Helmet would append a second set of tags and replace the curated title on mount.
export default function PageHead({ children }) {
  return isServerRendered() ? null : <Helmet>{children}</Helmet>;
}
