import React from 'react';
import { formatPostDate } from '../i18n/blogDataGenerator';
import { firstBlogImage } from '../utils/firstBlogImage';
import launch from '../i18n/launch.json';

export default function BlogPreview({ post, prefix, language, topic }) {
  const image = post.previewImage || firstBlogImage(post.content);
  const date = post.dateModified || post.date;
  return (
    <article data-post-preview={post.id} className="journal-post-preview">
      <a href={prefix + '/blog/' + post.id + '/'}>
        {image && <div className="journal-image">
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        </div>}
        <div className="journal-copy">
          <div className="journal-meta">
            <strong>{topic}</strong>
            <time dateTime={date}>
              {post.dateModified && launch[language].updated + ' '}{formatPostDate(date, language)}
            </time>
          </div>
          <h2>{post.title}</h2>
          <p>{post.description}</p>
        </div>
      </a>
    </article>
  );
}
