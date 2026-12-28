# BEL Trust - Biodiversity and Environment Leadership Trust

A modern Next.js landing page for the Biodiversity and Environment Leadership Trust charity organization.

## Features

- ✨ Built with Next.js 15 (App Router)
- 🎨 Styled with Tailwind CSS
- 📱 Fully responsive design
- 🖼️ Optimized images with Next.js Image component
- ⚡ Interactive components with React hooks
- 🎯 Smooth scrolling and animations
- ♿ Accessibility-focused

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
beltrust/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── Hero.tsx             # Hero section with navigation
│   ├── Navigation.tsx       # Header navigation component
│   ├── IntroSection.tsx     # Introduction section
│   ├── ImpactCard.tsx       # Impact statistics card
│   ├── Spotlight.tsx        # Featured spotlight section
│   ├── Expertise.tsx        # Interactive 6 pillars section
│   ├── CaseStudies.tsx      # Case studies with modal
│   └── Footer.tsx           # Footer with charity modal
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.ts          # Next.js configuration
```

## Key Sections

1. **Hero Section** - Full-screen hero with atmospheric background
2. **Introduction** - Three-column layout describing the organization
3. **Impact Card** - Statistics card with diagonal stripe design
4. **Spotlight** - Featured conservation story
5. **Areas of Expertise** - Interactive 6 conservation pillars with image switcher
6. **Case Studies** - Featured case study + 2-column grid with modals
7. **Footer** - Links and charity information modal

## Customization

### Colors

Custom brand colors are defined in `tailwind.config.ts`:

- Navy: `#1B1446`, `#251C5E`, `#352A7A`
- Lime Brand: `#66CC00`, `#5BB819`
- Pastel Green: `#D9F0C7`

### Fonts

The site uses:
- **Plus Jakarta Sans** - Headings and UI elements
- **Inter** - Body text

Fonts are loaded via Google Fonts in `app/globals.css`.

## Build for Production

```bash
npm run build
npm start
```

## License

© 2026 Biodiversity and Environment Leadership Trust (www.beltrust.org). All rights reserved.
