import { formatPostDate } from '../i18n/blogDataGenerator';
import launch from '../i18n/launch.json';
import React from 'react';
// Removed React Router - using direct HTML links
import './Blog.css';

// Function to extract the first image from content.
// `eager` is true for the first (above-the-fold) card only, every other
// card's image is lazy-loaded so the static listing page, which renders all
// posts for crawlers, doesn't fetch every header image on load.
const extractFirstImage = (content, eager) => {
  try {
    // Handle string content (from mock data)
    if (typeof content === 'string') {
      return null;
    }
    
    // Check if content exists and is a valid React element
    if (!content || !React.isValidElement(content)) {
      return null;
    }
    
    // Check if it has props and children
    if (!content.props || !content.props.children) {
      return null;
    }
    
    // Get the children of the content div
    const children = React.Children.toArray(content.props.children);
    
    // Find the first image element
    let firstImage = null;

    // First check for direct img elements
    for (const child of children) {
      if (React.isValidElement(child) && child.type === 'img') {
        firstImage = child;
        break;
      }
      // Also check inside figure elements
      if (React.isValidElement(child) && child.type === 'figure') {
        const figureChildren = React.Children.toArray(child.props?.children || []);
        for (const figChild of figureChildren) {
          if (React.isValidElement(figChild) && figChild.type === 'img') {
            firstImage = figChild;
            break;
          }
        }
        if (firstImage) break;
      }
    }
    
    // If we found an image, return it styled as a header
    if (firstImage && firstImage.props) {
      return (
        <div className="post-header-image">
          <img
            src={firstImage.props.src}
            alt={firstImage.props.alt || "Blog post header"}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      );
    }
    
    return null;
  } catch (error) {
    console.error("Error extracting image:", error);
    return null;
  }
};

// Keep the card as one link. Paragraphs from an article can contain their own
// links, which split the outer link when a browser parses the static HTML.
const readMore = {
  '': 'Continue reading', '/de': 'Weiterlesen', '/fr': 'Lire la suite',
  '/es': 'Seguir leyendo', '/jp': '続きを読む'
};

const BlogPreview = ({ post, languagePrefix = '', index = 0 }) => {
  const formatDate = value => formatPostDate(value, languagePrefix.replace('/', ''));
  
  return (
    <article className="blog-preview-article">
      <a href={`${languagePrefix}/blog/${post.id}/`} className="blog-preview-link">
        <div className="post-box post-preview" id={`post-${post.id}`}>
          {/* Extract and display the first image as a header */}
          {extractFirstImage(post.content, index === 0)}
          
          <h3 className="post-heading">
            <span className="post-title">{post.title}</span>
          </h3>
          <time className="post-date" dateTime={post.dateModified || post.date}>
            {post.dateModified && launch[languagePrefix.slice(1) || 'en'].updated + ' '}
            {formatDate(post.dateModified || post.date)}
          </time>
          
          {/* Description for SEO - shows meta description if available */}
          {post.description && (
            <p className="post-description-text">{post.description}</p>
          )}
          
          <span className="read-more-link">{readMore[languagePrefix] || readMore['']} →</span>
          
        </div>
      </a>
    </article>
  );
};

export default BlogPreview;
