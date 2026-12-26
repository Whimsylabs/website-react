import { formatPostDate } from '../i18n/blogDataGenerator';
import launch from '../i18n/launch.json';
import React from 'react';
// Removed React Router - using direct HTML links
import './Blog.css';
import { firstBlogImage } from '../utils/firstBlogImage';

// Keep the card as one link. Paragraphs from an article can contain their own
// links, which split the outer link when a browser parses the static HTML.
const readMore = {
  '': 'Continue reading', '/de': 'Weiterlesen', '/fr': 'Lire la suite',
  '/es': 'Seguir leyendo', '/jp': '続きを読む'
};

const BlogPreview = ({ post, languagePrefix = '', index = 0 }) => {
  const image = post.previewImage || firstBlogImage(post.content);
  const formatDate = value => formatPostDate(value, languagePrefix.replace('/', ''));
  
  return (
    <article className="blog-preview-article">
      <a href={`${languagePrefix}/blog/${post.id}/`} className="blog-preview-link">
        <div className="post-box post-preview" id={`post-${post.id}`}>
          {/* Extract and display the first image as a header */}
          {image && (
            <div className="post-header-image">
              <img src={image.src} alt={image.alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          )}
          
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
