# Naved Mahtab Khan - Portfolio

Personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React + Custom SVG
- **Deployment:** Vercel

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/            # Next.js App Router pages and API routes
├── components/     # React components (sections + UI primitives)
├── data/           # Static data (projects, experience, skills)
└── lib/            # Utility functions
```

## Customization

- **Projects:** Edit `src/data/projects.ts` to add/update projects
- **Experience:** Edit `src/data/experience.ts` to update work history
- **Skills:** Edit `src/data/skills.ts` to modify skill categories
- **Social links:** Update GitHub/LinkedIn URLs in `Hero.tsx` and `Footer.tsx`
- **Resume:** Place your resume PDF in `public/resume.pdf`

## Deployment

This project is optimized for [Vercel](https://vercel.com). Simply connect your GitHub repo and deploy.

```bash
npm run build
```

## License

MIT
