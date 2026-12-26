# Aravindaswamy Arumugam: portfolio and resume

Personal site of a senior full-stack .NET engineer. Built with Next.js (static export), React, TypeScript, Tailwind CSS and Motion.

## Run it

Install [Node.js](https://nodejs.org) 22.18 or newer, then:

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Builds the static site into `out/` |
| `npm run preview` | Serves `out/` at http://localhost:8080 |
| `npm run lint`, `npm run typecheck` | Code checks |
| `npm run resume` | Regenerates the resume PDF and DOCX in `public/` (needs Chrome or Edge) |
| `npm run og` | Regenerates the social sharing image |

## Update the content

The site and the resume share the same source, so edit once:

- `content/profile.ts`: contact details, summary, jobs, resume skills, education
- `content/projects.ts`: project case studies and their diagrams
- `content/expertise.ts`: the seven specializations, code samples and where each skill was used

Run `npm run resume` after changing `profile.ts` or `projects.ts`.

In `expertise.ts`, a skill lists the employers where it was used, or is marked `"core"` (on the resume) or `"working"` (working knowledge). When a `"working"` skill gains real project use, replace it with the role IDs, and move it from `additionalSkills` to `resumeSkills` in `profile.ts`.

## Deploy to GitHub Pages

1. In the repository, open Settings > Pages and set Source to **GitHub Actions**. Do this before merging: the old "deploy from branch" setting cannot serve this site.
2. Merge into `main`. The workflow in `.github/workflows/deploy.yml` checks, builds and publishes.

For a host at a domain root (Vercel, Netlify, Azure Static Web Apps), run `npm run build`, publish `out/`, and set `NEXT_PUBLIC_SITE_URL` to the site address.

## Contact form

By default the form opens the visitor's email app with the message filled in. To send directly from the page, set `NEXT_PUBLIC_CONTACT_ENDPOINT` to a service that accepts a JSON POST, such as Formspree or an Azure Function. On GitHub Pages, add it as a repository variable named `CONTACT_ENDPOINT`.

## Project layout

```
app/          Pages, metadata, sitemap, 404
components/   Interface components; demos/ holds the interactive examples
content/      All text and data
scripts/      Resume and image generators, local static server
legacy/       The previous Bootstrap site, kept for reference and not deployed
```
