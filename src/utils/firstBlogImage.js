import React from 'react';

// Keep the card image independent of title translations. Only serialise the
// image fields, never the article's React tree, into the static index.
export function firstBlogImage(node) {
  if (Array.isArray(node)) {
    for (const child of node) {
      const image = firstBlogImage(child);
      if (image) return image;
    }
    return null;
  }
  if (!React.isValidElement(node)) return null;
  if (node.type === 'img' && node.props.src) {
    return { src: node.props.src, alt: node.props.alt || '' };
  }
  return firstBlogImage(node.props.children);
}
