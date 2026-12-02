# Nagarash Fateh — Software & AI Engineer Portfolio

Personal portfolio built with React and Vite, presenting software engineering experience, AI/ML systems, full-stack platforms, education, certifications, and project details.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173`).

## Build & Preview Production Bundle

```bash
npm run lint
npm run build
npm run preview
```

## Centralized Configuration

All personal information, social links, experience timeline, skills, education, certifications, achievements, and project entries live in:

- [src/data/portfolioData.js](src/data/portfolioData.js)

To add GitHub repository links for any project, update its `githubUrl` field in `src/data/portfolioData.js`.

## Deployment on Vercel

The repository includes [vercel.json](vercel.json) configured for Vite (`npm run build`, output directory `dist`, and SPA rewrites).

1. Push the repository to GitHub.
2. Import the project in Vercel (framework preset: **Vite**).
3. Deploy with default settings (`npm run build` / `dist`).
