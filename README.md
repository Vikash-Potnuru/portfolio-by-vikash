# Vikash Potnuru – Personal Portfolio

A responsive single-page React portfolio built with beginner-friendly functional components and normal CSS.

## Stack
- React and Vite
- CSS (Flexbox, Grid and media queries)
- `react-vertical-timeline-component` for the education timeline

## Run locally
From the workspace root:
```bash
npm install --prefix vikash-portfolio
npm run dev
```
Or run `npm install` and `npm run dev` from the `vikash-portfolio` directory.

## Production build
```bash
npm run build
npm run preview
```

## Before publishing
- Replace `public/profile.png` if you want a different portrait.
- `public/resume.pdf` is included if the resume file was available when the project was packaged.
- Check all external profile, project and certificate links.
- The contact form validates fields and opens the visitor's default email application using a `mailto:` link. It does not send messages to a server.
- The Introduction to Databases certificate was listed on the resume, but no certificate URL was supplied, so its card has no external link.

## Deploy to Netlify
Push the project to GitHub, import the repository in Netlify, use `npm run build` as the build command and `dist` as the publish directory.
