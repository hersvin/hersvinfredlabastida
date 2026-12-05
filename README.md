# Hersvin Fred Labastida — Developer Portfolio

**Live site:** [hersvinfredlabastida.vercel.app](https://hersvinfredlabastida.vercel.app)

Full-stack developer (frontend focused) in Metro Manila with 3+ years building HR, payroll, inventory and operations systems end to end: **React and Next.js** web apps, **NestJS** APIs on PostgreSQL and MSSQL, and **React Native** mobile apps. Open to new opportunities.

- LinkedIn: [linkedin.com/in/hersvinfred](https://www.linkedin.com/in/hersvinfred)
- GitHub: [github.com/hersvin](https://github.com/hersvin)
- Email: hersvinlabastida@gmail.com

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, Bricolage Grotesque and IBM Plex Sans, light and dark themes |
| UI | Radix Toast, Lucide & Tabler icons |
| Contact form | EmailJS |
| Hosting | Vercel |

## Features

- One scrolling page built for recruiters: a hero ledger of what one hire covers, the business value, case studies, experience, references and contact.
- Case studies taken from my public GitHub repositories, each framed as the business problem and what I built.
- References marquee with DiceBear avatars; it pauses on hover and stays still for reduced motion.
- SEO: Open Graph and Twitter cards, canonical URL and `Person` JSON-LD structured data.
- Accessibility: skip link, semantic landmarks and lists, visible focus, labelled controls, reduced motion support.
- All content lives in one typed file, [`src/lib/portfolio-data.ts`](src/lib/portfolio-data.ts).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

### Environment variables

The contact form needs an [EmailJS](https://www.emailjs.com/) account. Create `.env.local`:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_KEY=your_public_key
```

Without these, the form tells visitors to email directly instead of failing silently.

## Project structure

```
src/
├─ app/            # layout (metadata, fonts, theme script), page (all sections), global styles
├─ components/     # contact form, theme toggle, toast primitives
├─ lib/            # portfolio-data.ts — all site content
└─ utils/          # toast hook
```
