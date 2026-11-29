# brannonglover.com

Personal site and résumé for Brannon Glover, built with React 19, TypeScript and Vite and hosted on Netlify.

## Develop

```bash
npm install
npm run dev        # http://localhost:3200
```

Or with Docker: `docker compose up`.

## Update the content

All the copy lives in [`src/data/profile.ts`](src/data/profile.ts): intro, links, skills, work history and education. The newest job goes first in `experience`, and the first entry is marked **Current**.

The downloadable résumé is [`public/Brannon-Glover-Resume.pdf`](public/Brannon-Glover-Resume.pdf). To change it, edit [`resume/resume.html`](resume/resume.html) and run `npm run resume` (needs Google Chrome) to rebuild the PDF.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server on port 3200             |
| `npm test`        | Run the Vitest suite                          |
| `npm run build`   | Type-check and build to `build/` for Netlify  |
| `npm run preview` | Serve the production build locally            |

## Deploy

Netlify builds every push to `main` using [`netlify.toml`](netlify.toml) (`npm run build`, publish `build/`, Node 22).
