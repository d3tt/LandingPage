# IMELDALIUS — Personal Lawyer Website

Professional static website for **Imeldalius, SH., MH., C.Med., CLD** — Dosen, Lawyer/Advokat, and Mediator.

## Tech Stack

- [Astro](https://astro.build/) — Static site generator
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS v4](https://tailwindcss.com/) — Utility-first CSS
- Static output — No server, database, or CMS required

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, trust strip, process steps, service preview, about preview, contact CTA |
| `/tentang` | About — Professional profile, roles, mediator positioning, documentation gallery |
| `/layanan` | Services — All 9 practice areas, interactive problem navigator, contact |

## Folder Structure

```
law v2/
├── astro.config.mjs          # Astro configuration (sitemap, Tailwind)
├── package.json
├── public/
│   ├── favicon.svg            # SVG favicon
│   ├── robots.txt             # Search engine crawler rules
│   └── images/
│       ├── profile/           # Professional portrait (see README inside)
│       └── documentation/     # Event/activity photos (see README inside)
├── src/
│   ├── components/
│   │   ├── Navbar.astro       # Sticky navigation with WhatsApp CTA
│   │   ├── Footer.astro       # Footer with contact, nav, disclaimer
│   │   ├── Hero.astro         # Homepage hero section
│   │   ├── TrustStrip.astro   # Credential identity strip
│   │   ├── ProcessSteps.astro # "Cara Saya Membantu" section
│   │   ├── ServicePreview.astro # Homepage service preview (6 items)
│   │   ├── ServiceList.astro  # Full service list (9 items)
│   │   ├── AboutPreview.astro # Homepage about section
│   │   ├── ContactCTA.astro   # Contact section (WhatsApp + Email)
│   │   ├── WhatsAppFloat.astro # Floating WhatsApp button
│   │   ├── RoleSection.astro  # Professional roles (Dosen, Advokat, Mediator)
│   │   ├── MediatorSection.astro # Mediator positioning
│   │   ├── DocumentationGallery.astro # Photo gallery with placeholders
│   │   └── ProblemNavigator.astro # Interactive service selector
│   ├── data/
│   │   └── site.ts            # ⭐ Centralized content — edit this to update the website
│   ├── layouts/
│   │   └── Layout.astro       # Base HTML layout with SEO, fonts, structured data
│   ├── pages/
│   │   ├── index.astro        # Homepage
│   │   ├── tentang.astro      # About page
│   │   └── layanan.astro      # Services page
│   └── styles/
│       └── global.css         # Design system, animations, Tailwind config
└── dist/                      # Built static files (after `npm run build`)
```

## Local Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Editing Content

### Lawyer Information

All website content is centralized in `src/data/site.ts`. Edit this single file to update:

- **Name & credentials** — `lawyer` object
- **Contact info** — `lawyer.phone`, `lawyer.email`
- **Services** — `services` array (title, description, WhatsApp message)
- **Process steps** — `processSteps` array
- **SEO metadata** — `seo` object

### WhatsApp Configuration

WhatsApp number is set in `src/data/site.ts`:

```ts
// The international format number (without +)
whatsappNumber: "6281285315172"
```

Each service has its own prefilled WhatsApp message:

```ts
{
  id: "pidana",
  title: "Pidana",
  whatsappMessage: "Halo Pak Imeldalius, saya ingin berkonsultasi mengenai persoalan hukum pidana.",
}
```

### SEO Configuration

Update titles and descriptions in the `seo` object in `src/data/site.ts`:

```ts
export const seo = {
  homeTitle: "Imeldalius, SH., MH., C.Med., CLD | Lawyer, Advokat & Mediator",
  homeDescription: "Website profesional Imeldalius...",
  // ...
};
```

## Image Replacement

### Profile Portrait

1. Place your photo in `public/images/profile/` (recommended: `portrait.webp`, 3:4 ratio, 1200×1600px)
2. Open `src/components/Hero.astro`
3. Replace the placeholder `<div>` with:
   ```html
   <img src="/images/profile/portrait.webp" alt="Imeldalius, SH., MH., C.Med., CLD" class="w-full h-full object-cover" loading="eager" />
   ```
4. Do the same in `src/pages/tentang.astro`

### Documentation Photos

1. Place photos in `public/images/documentation/` (e.g., `doc-1.webp`, `doc-2.webp`)
2. Open `src/components/DocumentationGallery.astro`
3. Replace placeholder `<div>` elements with `<img>` tags

See the README files inside each image directory for detailed instructions.

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Cloudflare Pages

```bash
# Install Wrangler
npm i -g wrangler

# Deploy
wrangler pages deploy dist
```

### Manual Upload

Run `npm run build` and upload the `dist/` folder to any static hosting provider.

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Warm Ivory | `#F6F2EA` | Background |
| Near Black | `#171717` | Primary text |
| Warm Gray | `#68645D` | Secondary text |
| Deep Burgundy | `#651F2A` | Accent, buttons, links |
| Muted Brass | `#A48A5A` | Sparingly used accent |
| Cormorant Garamond | Heading font | Serif, editorial |
| Inter | Body font | Sans-serif, modern |

## License

© 2026 Imeldalius. All rights reserved.
