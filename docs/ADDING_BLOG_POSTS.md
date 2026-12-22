# Adding New Blog Posts to WhimsyLabs Website

This guide explains how to add new blog posts to the WhimsyLabs MPA (Multi-Page Application) build-static system.

## Overview

The blog system uses a translation-based architecture where:
- Blog posts are stored as JavaScript modules (not Markdown)
- Each post has translations for 4 languages: English (en), Spanish (es), French (fr), German (de)
- Content is written in JSX for rich formatting
- The build script generates static HTML files for each post in each language

## Step-by-Step Guide

### Step 1: Create Blog Post Directory

Create a new directory for your post in `src/i18n/blog/`:

```bash
mkdir src/i18n/blog/post15
```

Use sequential numbering (post15, post16, etc.).

### Step 2: Create Translation Files

Create four translation files, one for each supported language:

#### English Version: `src/i18n/blog/post15/en.js`

```javascript
// English - Post 15: Your Descriptive Title
import React from "react";

export const title = "Your Blog Post Title Here";

export const description =
  "A compelling description of your blog post for SEO and previews. Keep it under 160 characters for optimal search engine display.";

export const keywords =
  "keyword1, keyword2, keyword3, virtual labs, STEM education";

export const content = (
  <div>
    <p>
      Your first paragraph of content goes here. Write engaging,
      educational content that provides value to readers.
    </p>

    <h2>Section Heading</h2>
    <p>
      Continue with more content. You can use standard HTML/JSX elements.
    </p>

    <img
      src="/images/your-image.png"
      alt="Descriptive alt text for accessibility"
      className="rounded shadow center limited-size"
    />
    <p className="caption">
      Caption explaining the image above.
    </p>

    <p>
      More content paragraphs...
    </p>

    <ul>
      <li>Bullet points work too</li>
      <li>Great for listing key points</li>
    </ul>

    <blockquote>
      You can include quotes or callouts like this.
    </blockquote>

    <h2>Further Reading</h2>
    <p>
      Check out our other posts on{" "}
      <a href="/blog/related-post-slug">Related Topic</a>.
    </p>
  </div>
);
```

#### Other Languages

Create the same structure for other languages:

- **Spanish**: `src/i18n/blog/post15/es.js`
- **French**: `src/i18n/blog/post15/fr.js`
- **German**: `src/i18n/blog/post15/de.js`

Each file should have the same structure but with translated content.

### Step 3: Register the Post

Edit `scripts/generate-blog-data.js` and update three arrays:

#### 1. Add to blogPosts array (around line 9):

```javascript
const blogPosts = [
  'post1', 'post2', 'post3', 'post4', 'post5', 'post6',
  'post7', 'post8', 'post9', 'post10', 'post11', 'post12',
  'post13', 'post14', 'post15'  // Add your new post here
];
```

#### 2. Add slug mapping (around line 13):

```javascript
const postIdToSlug = {
  'post1': 'whimsylabs-education-revolution',
  // ... existing posts ...
  'post15': 'your-blog-post-slug-here'  // Create a URL-friendly slug
};
```

**Slug Guidelines:**
- Use lowercase letters only
- Separate words with hyphens (-)
- Keep it short but descriptive
- Include main keywords
- Examples: `ai-tutoring-guide`, `virtual-lab-benefits`, `stem-education-future`

#### 3. Add the publication date

Add the post ID and its original ISO publication date to `src/i18n/blogDates.json`. Keep the component’s date in sync. For a substantive revision, export `updatedDate` in the revised translation file and re-export it from the English component. The build uses this for the visible update date, article metadata and structured data.

### Step 4: Add Images (if needed)

If your post includes images:

1. Place images in `public/images/`
2. Use descriptive filenames: `virtual-lab-interface.png`
3. Optimize images before adding (compress, resize appropriately)
4. Reference in your post with: `src="/images/your-image.png"`

### Step 5: Generate Blog Data

Run the generator script to compile all blog post metadata:

```bash
npm run generate-blog-data
```

(Alternatively, you can run `node scripts/generate-blog-data.js` directly)

**Expected Output:**
```
🔄 Generating static blog data...
✅ Loaded post15 for en: Your Blog Post Title Here...
✅ Loaded post15 for de: Your Blog Post Title Here...
✅ Loaded post15 for fr: Your Blog Post Title Here...
✅ Loaded post15 for es: Your Blog Post Title Here...
✅ Generated blog data at src/i18n/blogData.generated.js

📊 Blog Data Summary:
   EN: 15 posts (15 full translations)
   DE: 15 posts (15 full translations)
   FR: 15 posts (15 full translations)
   ES: 15 posts (15 full translations)
```

### Step 6: Build the Static Site

Build the complete static site with all languages:

```bash
npm run build-static
```

**For faster testing (English only):**

```bash
BUILD_LANGUAGES=en npm run build-static
```

The build process will:
- Generate static HTML for your new post at `/en/blog/your-slug/index.html`
- Add it to the blog listing page
- Create proper SEO metadata and schema markup
- Generate versions for all languages

### Step 7: Test Locally

Serve the built site:

```bash
npx serve build
```

Then test:
- **Blog listing**: http://localhost:3000/en/blog/
- **Your new post**: http://localhost:3000/en/blog/your-blog-post-slug-here/
- **Other languages**: http://localhost:3000/es/blog/your-blog-post-slug-here/

### Step 8: Validate and Deploy

1. **Validate translations:**
   ```bash
   npm run validate-blog-translations
   ```

2. **Check for broken links and images**

3. **Test all language versions**

4. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```

## Content Guidelines

### Writing Style
- Write clear, educational content
- Use short paragraphs (2-4 sentences)
- Include practical examples
- Add relevant images and diagrams
- Link to related blog posts

### SEO Optimization
- **Title**: 50-60 characters, include main keyword
- **Description**: 120-160 characters, compelling summary
- **Keywords**: 5-10 relevant keywords
- **Headings**: Use H2 for main sections, H3 for subsections
- **Images**: Always include descriptive alt text

### Formatting Classes

Use these CSS classes for consistent styling:

```javascript
// Images
<img src="/images/photo.png" className="rounded shadow center limited-size" />

// Captions
<p className="caption">Image caption text</p>

// Links to other posts
<a href="/blog/other-post-slug">Related Article</a>

// External links (open in new tab)
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
  External Resource
</a>
```

## Troubleshooting

### Post not appearing in blog list

1. Check that post is in `blogPosts` array in `generate-blog-data.js`
2. Run `npm run generate-blog-data` again
3. Rebuild with `npm run build-static`

### Translation fallback warnings

If you see warnings like "Translation not found for post15 in es":
- The system will use English as fallback
- Complete the translation when possible
- The post will still appear but show English content

### Images not loading

1. Verify image is in `public/images/`
2. Check path starts with `/images/` (not relative path)
3. Verify image filename matches exactly (case-sensitive)
4. Rebuild the site after adding images

### Build errors

Common issues:
- **Syntax error in JSX**: Check all tags are properly closed
- **Missing export**: Ensure `title`, `description`, and `content` are exported
- **Invalid date format**: Use YYYY-MM-DD format
- **Duplicate slug**: Each post must have unique slug

## Advanced Topics

### Language-Specific (Region-Specific) Posts

Some posts are only relevant to one market (e.g. UK education-policy posts about Ofsted, GCSE, SEND, or the DfE). These should be **English-only** rather than translated into all five languages.

To restrict a post, add its slug to `src/i18n/blogPostLanguageRestrictions.json`, mapping it to the list of languages it should be published in (build codes: `en`, `es`, `fr`, `de`, `jp`):

```json
{
  "send-white-paper-2026-science-practicals": ["en"]
}
```

A post listed here is **excluded** from the listings, sitemap, and page generation of any language not in its array. A single config drives every consumer:

- `scripts/generate-blog-data.js`, `src/i18n/blogDataGenerator.js`, and `src/Components/Blog.js` — skip the post for disallowed languages, so it never appears in those locales' blog listings (server-rendered cards, sidebar, schema, or client-loaded list).
- `build.js` — does not generate the full localized page; instead writes a small **200-status redirect stub** at `/<lang>/blog/<slug>/` (noindex + meta-refresh + JS redirect, canonical to the English URL) so the localized URL is a real redirect rather than a 404. Also omits the disallowed languages from `sitemap.xml`.
- `scripts/metadata-injector.js` — emits `hreflang` only for the allowed languages on the English page.
- `public/404.html` — a generic fallback rule redirects any *non-existent* localized blog URL (`/<lang>/blog/...`, e.g. typos) to its English URL.
- Validators are stub-aware via `scripts/is-redirect-stub.js`: the SEO/content validators skip redirect stubs, and the translation/hreflang validators skip a restricted post's unpublished languages. So a restricted post needs no `de/fr/es/ja` files and the build stays green. **If you add a NEW page validator that scans every `index.html`, add the `isRedirectStub()` skip to it too.**

You do **not** need to create `de.js`/`fr.js`/`es.js`/`ja.js` translation files for a restricted post — only `en.js` (and the `Post{N}.js` component). After editing the JSON, run `npm run generate-blog-data` and rebuild.

### Cross-Linking Posts

Add links to related posts in your "Further Reading" section:

```javascript
<h2>Further Reading</h2>
<p>
  Learn more about related topics:
</p>
<ul>
  <li>
    <a href="/blog/ai-tutoring-guide">AI Tutoring in Virtual Labs</a>
  </li>
  <li>
    <a href="/blog/virtual-lab-benefits">Benefits of Virtual Laboratories</a>
  </li>
</ul>
```

### Rich Media

You can embed videos, code snippets, and interactive elements:

```javascript
// Video
<video controls className="rounded shadow center limited-size">
  <source src="/videos/demo.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

// Code snippet
<pre><code>
  const example = "code here";
</code></pre>
```

### Schema Markup

The build system automatically adds schema markup for:
- Article type
- Author information
- Publication date
- Organization details

No manual schema markup needed.

## Quick Reference

```bash
# Create new post directory
mkdir src/i18n/blog/post15

# Edit blog configuration
# Edit: scripts/generate-blog-data.js

# Generate blog data
npm run generate-blog-data

# Build (all languages)
npm run build-static

# Build (English only - faster)
BUILD_LANGUAGES=en npm run build-static

# Test locally (no -s: this is an MPA)
npx serve build

# Validate translations
npm run validate-blog-translations

# Deploy
npm run deploy
```

## Files to Edit

For each new post, you'll need to create/edit these files:

### 1. Create Blog Post Translation Files
- `src/i18n/blog/post{N}/en.js` (English - required)
- `src/i18n/blog/post{N}/es.js` (Spanish - required)
- `src/i18n/blog/post{N}/fr.js` (French - required)
- `src/i18n/blog/post{N}/de.js` (German - required)

### 2. Create Blog Post Component File
- `src/Components/blog/Post{N}.js` (fallback component for build system)

**Template for Post{N}.js:**
```javascript
import React from "react";

export const title = "Your Blog Post Title";
export const date = "2025-12-15"; // Format: YYYY-MM-DD
export const slug = "your-blog-post-slug-here";
export const description = "Description of your blog post.";
export const keywords = [
  "keyword1",
  "keyword2",
  "virtual labs",
  "STEM education"
];

export const content = (
  <div>
    <p>Your content here...</p>
  </div>
);
```

### 3. Update Configuration Files

1. Map `post{N}` to the article slug in `src/i18n/blogPostSlugs.json`.
2. In `scripts/generate-blog-data.js`, update `blogPosts`. Add the date to `src/i18n/blogDates.json`. Keep the date identical to the date in the article component.
3. In `src/i18n/blogDataGenerator.js`, import `Post{N}` and add it to `ALL_POSTS` in numerical order. Both blog components read the resulting shared catalogue. For a specific classroom link, add a `PRACTICAL_GUIDES` entry in `src/Components/BlogPost.js`.
4. In `build.js`, follow the example of `Post58` for the two fallback paths. Require the component and include it in both fallback arrays.

Keep the English component and translation in sync. The component can re-export the English translation's title, content, description and keywords as `Post58.js` does. The static English body uses the component, while the index description comes from the translated metadata.

### 4. Add Images (if needed)
- `public/images/` (add any images your post uses)

### 5. Generate and Build
```bash
npm run generate-blog-data  # Generate metadata
npm run build-static        # Build the site
```

That's it! The build system handles everything else automatically.
