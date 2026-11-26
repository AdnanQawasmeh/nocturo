# NOCTURO

A design prototype for a streaming service: cinema after dark.

Built with React 18, React Router and Tailwind CSS 4 on Vite.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5180.

## What's inside

- **Profiles**: each profile is a moon phase and keeps its own list.
- **Home**: the hero is "Tonight", a schedule of showtimes that drives the big screen. The rows include a Top 10.
- **Title page** (`/title/:id`): details, cast and similar titles.
- **Player** (`/watch/:id`): custom controls. Space plays or pauses, the arrow keys skip 10 seconds, M mutes.
- **Search** (`/search`): free text plus genre filters, kept in the URL.
- **My List** (`/my-list`): saved per profile in localStorage.
- **Brand guidelines** (`/brand`): logo, palette, type, controls and voice.

`v1/` holds the first plain HTML/CSS/JS version.

## Media

Video clips are open-licence films from the Blender Foundation (via W3C, Blender and test-videos.co.uk) and MDN CC0 samples. Stills are placeholders from picsum.photos. The clips don't match the made-up titles.
