# Ranindram.dev Portfolio

A modern, recruiter-focused portfolio built with Next.js, Tailwind CSS, and Framer Motion.

## Overview
This project is a high-performance personal portfolio for Ranindram Dutta, designed to showcase engineering, AI, systems, and research work in a clean product-style interface.

## Tech Stack
- Next.js (App Router)
- React
- Tailwind CSS (with custom CSS system in `app/globals.css`)
- Framer Motion

## Core Features
- Sticky smart navbar with active section indicator
- Animated hero with signature highlight styling
- Filterable project grid (`Web`, `AI`, `Data`, `Systems`, `Hardware`, `Research`)
- Featured project emphasis
- Responsive coding stack tiles
- Left-rail experience timeline with progress animation
- Contact actions (email + copy email)
- Resume download (`/public/resume.pdf`)
- Security headers via Next middleware

## Security Hardening
Security is handled at HTTP header level in [`middleware.js`](/Users/ranindram/Documents/Ranindram/middleware.js):
- `Content-Security-Policy`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy`
- `Permissions-Policy`
- `Cross-Origin-Opener-Policy`
- `Strict-Transport-Security` (on HTTPS)

## Project Structure
```txt
/Users/ranindram/Documents/Ranindram
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── portfolio-page.jsx
├── public/
│   ├── resume.pdf
│   └── project-covers/
├── middleware.js
├── package.json
└── README.md
```

## Local Development
```bash
cd /Users/ranindram/Documents/Ranindram
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Production Build
```bash
npm run build
npm run start
```

## Customization Guide
### 1. Personal Links and Contact
Edit constants in [`components/portfolio-page.jsx`](/Users/ranindram/Documents/Ranindram/components/portfolio-page.jsx):
- `CONTACT_EMAIL`
- `CONTACT_LINKEDIN`
- `CONTACT_GITHUB`

### 2. Projects
Update the `projects` array in [`components/portfolio-page.jsx`](/Users/ranindram/Documents/Ranindram/components/portfolio-page.jsx):
- title
- description
- stack
- category
- year
- impact
- live/code links
- image path

### 3. Experience
Update `experiences` in [`components/portfolio-page.jsx`](/Users/ranindram/Documents/Ranindram/components/portfolio-page.jsx).

### 4. Styling and Motion
All design tokens and responsive behaviors are in [`app/globals.css`](/Users/ranindram/Documents/Ranindram/app/globals.css).

### 5. Resume
Replace:
- [`public/resume.pdf`](/Users/ranindram/Documents/Ranindram/public/resume.pdf)

## Deploy
Recommended: Vercel
1. Push this project to GitHub.
2. Import repo in Vercel.
3. Use default Next.js build settings.
4. Deploy.

## Notes
- Legacy static files (`index.html`, `styles.css`, `script.js`) remain in root but are not used by the Next.js app.
- For best recruiter readiness, keep project links and social URLs fully populated.
