# Shree Jalaram Estate Frontend

This frontend is built with React + Vite and now includes build-time prerendering for SEO-critical routes.

## Local Development

1. Install frontend dependencies.
2. Run `npm run dev` in this folder.

## Backend Setup

1. Go to sibling backend folder: `../backend`.
2. Copy `.env.example` to `.env`.
3. Configure `MONGODB_URI`, JWT secrets, and site/frontend URLs.
4. Run `npm install`.
5. Seed initial data with `npm run seed`.
6. Start backend with `npm run dev`.

## Production Build With Prerender

- Run `npm run build`.
- This runs Vite build and then `react-snap` (`postbuild`) to prerender:
	- `/`
	- `/aboutus`
	- `/projects`
	- `/contactus`
	- `/search`
	- `/reviews`
	- `/residential`
	- `/commercial`

These generated HTML files improve crawlability and indexing quality for Google and other search engines.

## Deployment Notes

- `vercel.json` is configured to serve existing prerendered/static files first and then fallback to SPA routing.
- Keep `VITE_SITE_URL` and backend `SITE_URL` aligned to ensure correct canonical URLs and sitemap entries.
