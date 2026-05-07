# Deploy Notes: I 35 Kennel and Dog Training LLC

## Deploy Command
```bash
cd "/Users/user/Projects Folder/The Watering Hole/Website Service/Demos/Business-Commerce/I 35 Kennel and Dog Training LLC/Demo 1" && npx wrangler deploy
```

## Pre-deploy Checklist
- [ ] Replace `G-XXXXXXXXXX` with real GA4 Measurement ID in `index.html`
- [ ] Replace `VERIFICATION_TOKEN_HERE` with Google Search Console verification token in `index.html`
- [ ] Replace `__CUSTOM_DOMAIN__` with actual domain in `index.html`, `public/sitemap.xml`, `public/robots.txt`
- [ ] Connect custom domain in Cloudflare dashboard
- [ ] Set up Cloudflare Email Routing for contact form
- [ ] Submit sitemap.xml to Google Search Console

## Tech Stack
- React 18 + Vite 5 + TypeScript + Tailwind CSS 3 + React Router 6
- Cloudflare Workers with Assets (SPA mode)
- No CMS (content in source)

## Pages
1. Home (`/`)
2. Programs (`/programs`)
3. About (`/about`)
4. Gallery (`/gallery`)
5. Contact (`/contact`)
6. Legal (`/legal`)
7. 404 (catch-all)

## Notes
- Contact form is client-side only (needs Worker + Email binding for production)
- Booking placeholder on Contact page (online scheduling coming soon messaging)
- All Unsplash photos HEAD-checked 200 OK as of 2026-05-06
