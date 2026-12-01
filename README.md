# Saurabh Varma — Portfolio (React)

A React + Vite port of the Django portfolio in the parent folder. It has the same design, content, URLs and interactions, built as a static site you can deploy to Vercel or Netlify. The Django project is unchanged and still runs on its own.

## Run locally

Requires Node 20.19+ (tested on Node 24).

```bash
npm ci            # install exact versions from package-lock.json
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve dist/ locally
```

## Contact form setup

On the Django site the form saved messages to the database and emailed you. A static site has no server, so the React form posts JSON to a form-to-email service instead:

1. Create a form at a provider such as [Formspree](https://formspree.io) and copy its endpoint (`https://formspree.io/f/<id>`).
2. Locally, copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT`. On Vercel or Netlify, add the same variable in the project settings, then redeploy.
3. If your provider uses a different domain, add it to `connect-src` in `vercel.json` and `public/_headers`.

If the endpoint isn't set, the form shows a "not connected yet" message instead of failing silently. Validation matches the Django form: name required (up to 120 characters), valid email, a known project type, a message up to 2,000 characters, and a hidden honeypot field. Turn on the provider's own spam filtering and rate limits as well.

## Editing content

All copy lives in `src/data/content.js`. It was exported from the Django admin database, and its structure mirrors the Django models. Images are in `src/assets/images/`. To add a resume, put the PDF in `public/` and set `site.resumeUrl` (for example, `'/resume.pdf'`).

## Structure

```
src/
  main.jsx, App.jsx        entry point and routes (/, /contact/, /projects/, /projects/:slug/)
  data/content.js          all site content
  components/              Navbar, Hero, ThemeEditor, Marquee, Work, ProjectCard, About,
                           CodeCard, Experience, Process, Services, Contact, Footer,
                           Layout, ScrollChrome, PointerEffects, Icon
  pages/                   Home, ContactPage, ProjectList, ProjectDetail, NotFound
  hooks/                   useScrollFrame, useReveal, useMagnetic, useDocumentMeta
  context/ContactContext   shares the form's project type (for "Start with this" and the Work card)
  lib/                     dotField (hero canvas), contact (validation and sending), motion, format
  styles/                  global.css (Django base.css), home.css, projects.css
public/                    theme-init.js (prevents a theme flash), _redirects and _headers (Netlify)
vercel.json                SPA rewrites and security headers (Vercel)
```

## Deploy

**Vercel:** import the repository, set the root directory to `react-portfolio`, and keep the Vite preset (`npm run build`, output `dist`). Add `VITE_CONTACT_ENDPOINT`. `vercel.json` provides the SPA rewrites and security headers.

**Netlify:** set the base directory to `react-portfolio`, the build command to `npm run build` and the publish directory to `react-portfolio/dist`. Add `VITE_CONTACT_ENDPOINT`. `public/_redirects` and `public/_headers` are copied into `dist/` automatically.

## Dependencies

Dependencies are installed with a 7-day release cooldown (`npm install --before=<date 7 days ago>`) and pinned exactly. Use `npm ci` in CI so installs follow the lockfile.
