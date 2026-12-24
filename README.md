# MERUS website

The public website for MERUS: rides by car and parcels by bike or car, in one app.

Built with Next.js 16 (App Router), Tailwind CSS 4, Motion and Mapbox GL.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the keys
npm run dev
```

Open http://localhost:3000. Pages live under `/{region}/{lang}`, for example `/ng/en`.

## Scripts

- `npm run dev` starts the dev server
- `npm run build` makes a production build
- `npm run lint` checks the code

## Where things are

- `app/[region]/[lang]` holds the pages: home, ride, send, business, drive, prices, about, get app and the legal pages
- `components/home` holds the home page sections, including the maps
- `components/site` holds shared parts: header, footer, glass buttons, welcome and cookie notices
- `components/motion` and `components/kokonutui` hold vendored animation components
- `lib` holds data, routes, locales and helpers
- `public/img` holds images and 3D icons

## Notes

- Service areas come from the MERUS API, so the site shows only places that are live.
- The maps load only when their section comes near the screen and pause when they are off screen.
- `.env.local` is never committed. See `.env.example` for the keys.
