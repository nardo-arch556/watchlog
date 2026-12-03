# WatchLog

A TV show and anime tracker built for CPAN144 using Next.js and React.

## Phase 1 Features
- Next.js project with Pages Router and CSS Modules
- Pages: Home (`/`), My Watchlist (`/watchlist`), About (`/about`)
- Reusable components: Navbar, Footer, Layout, ShowCard
- Watchlist state lifted into `pages/_app.js` and passed down via props
- Interactive element on every page (title filter, status filters/dropdowns, FAQ accordion)
- Responsive layout for desktop and mobile

## Run Locally
    npm install
    npm run dev

Then open http://localhost:3000

## Folder Structure
- `components/` reusable UI components
- `pages/` routes
- `data/` sample data (placeholder until API integration)
- `public/assets/` images and icons
- `styles/` global and shared CSS

## Planned
Show search via the TVMaze API, show detail pages, episode tracking, ratings, localStorage persistence, and deployment.