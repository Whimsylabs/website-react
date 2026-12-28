# WhimsyLabs Website

This is the official website for WhimsyLabs, a company that provides virtual laboratory simulations for educational purposes. The website showcases the company's products, services, blog, and contact information.

## Project Overview

WhimsyLabs offers award-winning virtual labs for Biology, Chemistry, Physics, and more. This website serves as the primary online presence for the company, highlighting its innovative approach to STEM education through virtual simulations.

## Key Features

- **Interactive Design**: Animated elements including bubbles, waves, and text effects
- **Responsive Layout**: Optimized for all device sizes
- **Blog System**: Dynamic blog with multiple posts
- **Service Showcase**: Information about custom simulation development
- **Partner Showcase**: Display of educational and business partners

## Technology Stack

- React.js
- React Router for navigation
- CSS3 with animations and responsive design
- GitHub Pages for deployment

## Website enquiries in Google Sheets

Keep WhimsyCRM offline. The static website posts directly to the Google Apps Script web app. Set the GitHub Actions secret `FORM_SCRIPT_URL` to its deployed HTTPS /exec URL. The URL is public in the built site. Never embed a spreadsheet credential or an editor link. For local builds, use the ignored src/config.js with an exported config object containing formScriptUrl. Use a separate test sheet for delivery checks.

Keep the existing general and trial routes in Apps Script. Only return a success receipt after the row is stored. Campaigns include their subject and programme details in the message column so they remain readable with the existing sheet layout. Calendar reservations use a separate booking service.

## School practical mailing list

The homepage signup records a separate opt-in for half-termly practical ideas. In the contact sheet, filter the message column for `[school-practicals] SUBSCRIBE` to find requests to add to the list. Merge requests by email address and honour removals sent to `inquiries@whimsylabs.ai` before each mailing. The website collects signups. Sending an issue is a separate step.

## Development Setup

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository
   ```
   git clone https://github.com/yourusername/whimsylabs-website.git
   cd whimsylabs-website
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Start the development server
   ```
   npm start
   ```

The app will run in development mode at [http://localhost:3000](http://localhost:3000).

## Available Scripts

### Development
- `npm start` - Run development server (port 3000)
- `npm run dev` - Build and run dev server with auto-rebuild (port 3001)
- `npx serve build` - Serve built site locally (do NOT use `-s`; this is an MPA, and `-s` makes serve return the home page for every route)

### Building

`npm run build-static` is the canonical production build. Under the hood the build is a two-stage pipeline:

- `npm run build-static` - **Canonical build command**: runs `build-spa` (the CRA/webpack compile), then `node build.js` (prerenders static HTML for every route and language), then the full validator suite. Use this for all deploys.
- `npm run build-spa` - Internal first stage only: compiles the React app into `build/`. Not deployable on its own — it produces the SPA shell and bundles but no prerendered static HTML.
- `npm run build-english-only` - Runs `build-spa`, then prerenders English-only static HTML (faster for testing). Skips most validators.
- `npm run clean-build` - Clean build directory

### Blog Management
- `npm run generate-blog-data` - Generate blog metadata from translation files (run after adding/editing posts)
- See [docs/ADDING_BLOG_POSTS.md](docs/ADDING_BLOG_POSTS.md) for detailed instructions on adding blog posts

### Deployment
- `npm run deploy` - Build and deploy to GitHub Pages

**Note**: Do NOT use `npm run build` alone - it doesn't include static HTML generation. Always use `npm run build-static`.

## Deployment

The website is deployed on GitHub Pages. To deploy updates:

1. Make your changes and test them locally
2. Run `npm run deploy` to build and deploy to GitHub Pages
3. The site will be available at [https://whimsylabs.ai](https://whimsylabs.ai)

### Multi-Page Application Structure

This website uses a hybrid approach that combines React with static HTML generation:

- Each main route (`/`, `/blog`, `/services`, `/features`) has its own HTML file
- The `generate-html-pages.js` script creates these files during the build process
- This approach improves SEO and allows direct access to URLs like [https://whimsylabs.ai/blog](https://whimsylabs.ai/blog)

For more details on how this works, see [MPA-CONVERSION.md](MPA-CONVERSION.md).

## Project Structure

- `src/Components/`: React components for the website
- `src/Components/blog/`: Blog post components
- `public/images/`: Image assets (moved from src/Components/images/)
- `public/videos/`: Video assets (moved from src/Components/videos/)
- `public/`: Static assets and HTML template

## Design Guidelines

- **Color Palette**: Purple (#1f1968), light blue (#95CEF6), and lavender (#dabeff)
- **Typography**: Primarily uses Poppins font family
- **Animations**: Subtle animations for enhanced user experience
- **Component Structure**: Each component has its own CSS file for maintainability

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add some amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

Proprietary - All rights reserved by WhimsyLabs.
