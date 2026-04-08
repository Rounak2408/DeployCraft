# DeployCraft

Premium deployment documentation platform for modern web applications.

![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?style=for-the-badge&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-0ea5e9?style=for-the-badge&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript)
![Status](https://img.shields.io/badge/Status-Production%20Ready-22c55e?style=for-the-badge)

DeployCraft is a dark-first, documentation-style React application that explains how to deploy, brand, and productionize a project in a real-world workflow.

## Live Documentation Scope

- Deployment to Vercel with production settings
- Environment variable strategy for local and production
- Custom domain connection and DNS setup
- Branding implementation (logo, favicon, metadata, OG image)
- Metadata and SEO readiness
- Production launch checklist
- Troubleshooting FAQ for common deployment errors

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- shadcn-style reusable UI components
- Lucide Icons
- Framer Motion (subtle documentation animations)

## Project Structure

```txt
DeployCraft/
├─ src/
│  ├─ components/
│  │  ├─ docs/
│  │  │  ├─ callout.tsx
│  │  │  └─ code-block.tsx
│  │  └─ ui/
│  │     ├─ accordion.tsx
│  │     ├─ badge.tsx
│  │     ├─ button.tsx
│  │     └─ card.tsx
│  ├─ lib/
│  │  └─ utils.ts
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ style.css
├─ docs/
│  └─ DEPLOYMENT-DOMAIN-BRANDING.md
└─ README.md
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment and Launch

This project includes a dedicated launch guide:

- [`docs/DEPLOYMENT-DOMAIN-BRANDING.md`](docs/DEPLOYMENT-DOMAIN-BRANDING.md)

It covers deployment, domain setup, environment configuration, branding standards, and production launch checks.

## Production Notes

- Only use `VITE_` prefixed variables in frontend code.
- Never expose private API secrets in client-side environment files.
- Verify all routes and metadata before release.

## License

MIT
