# Interactive Exploratory Map

A full-screen collaborative map for collecting, browsing, and revisiting meaningful places. The project began as a Fulbright community map for New Taipei and is packaged here as a focused public demo of place-based storytelling.

## Highlights

- Full-screen Mapbox interface with responsive desktop and mobile controls.
- Photo-based map pins with place names, captions, and author attribution.
- Random spot discovery for lightweight exploration.
- Local browser mode for demos without a database.
- Optional Supabase persistence for shared pins, image storage, and realtime updates.
- Owner-side deletion permissions using anonymous local user IDs and delete tokens.

## Tech Stack

- React 18, TypeScript, and Vite
- Tailwind CSS for interface styling
- Mapbox GL for map rendering and camera controls
- Supabase for optional collaborative storage
- Vitest for regression tests
- GitHub Actions for build and test checks

## Local Development

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Add a Mapbox public token:

```bash
VITE_MAPBOX_ACCESS_TOKEN=pk_your_token_here
```

Start the app:

```bash
npm run dev
```

## Optional Shared Persistence

Without Supabase variables, the app runs in local browser mode and stores pins in `localStorage`.

For a shared public map, add:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

The database and storage setup lives in `supabase/fulbrightmap-schema.sql`.

## Scripts

```bash
npm run dev       # Start local development
npm run build     # Build production assets
npm run preview   # Preview the production build
npm run test      # Run Vitest tests
npm run lint      # Run ESLint
```

## Deployment

The app is designed for Vercel or any static host that supports Vite builds. Configure the same environment variables in production:

- `VITE_MAPBOX_ACCESS_TOKEN`
- `VITE_SUPABASE_URL`, optional
- `VITE_SUPABASE_ANON_KEY`, optional

