# Varun Portfolio (React + Vite + Tailwind)

A fast, modern portfolio site for **Sai Varun Tallapally** built with React, Vite, and Tailwind CSS.

## Quickstart

```bash
# 1) Extract and enter folder
cd varun-portfolio

# 2) Install dependencies (use npm, pnpm, or yarn)
npm install

# 3) Run locally
npm run dev

# 4) Build for production
npm run build
```

## Customize

- Edit content in `src/data.js` (name, summary, skills, experience, education, certifications).
- Replace emoji avatar in `Hero.jsx` with your photo.
- The contact form is static—wire it up to Formspree/Netlify/GetForm or your own backend.
- Résumé file is at `public/resume.pdf` (already included).

## Deploy

- **Netlify**: drag-n-drop the `dist/` folder or connect repo.
- **Vercel**: import repo, framework = Vite, build = `npm run build`, output = `dist`.
- **Firebase Hosting**: `firebase init hosting` → `firebase deploy`.
