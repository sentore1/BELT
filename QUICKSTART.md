# Quick Start Guide - BEL Trust Website

## ✅ Project Setup Complete!

Your Next.js landing page for BEL Trust has been successfully converted from HTML and is ready to run.

## 🚀 Run the Development Server

Open your terminal in this directory and run:

```bash
npm run dev
```

Then open your browser to: **http://localhost:3000**

## 📁 Project Structure

```
beltrust/
├── app/
│   ├── globals.css          ← Global styles, Tailwind, custom CSS
│   ├── layout.tsx           ← Root layout with SEO metadata
│   └── page.tsx             ← Main landing page (imports all sections)
│
├── components/
│   ├── Hero.tsx             ← Hero section with full-screen background
│   ├── Navigation.tsx       ← Header nav with dropdown & mobile menu
│   ├── IntroSection.tsx     ← 3-column introduction
│   ├── ImpactCard.tsx       ← Green impact stats card with stripes
│   ├── Spotlight.tsx        ← Featured conservation story
│   ├── Expertise.tsx        ← Interactive 6 pillars with image switcher
│   ├── CaseStudies.tsx      ← Case studies section with modals
│   └── Footer.tsx           ← Footer with organization info modal
│
├── public/                  ← Static assets (add images, fonts here)
├── node_modules/            ← Dependencies (auto-generated)
│
└── Config Files:
    ├── next.config.ts       ← Next.js config (image domains)
    ├── tailwind.config.ts   ← Custom colors, fonts, shadows
    ├── tsconfig.json        ← TypeScript settings
    ├── postcss.config.mjs   ← PostCSS for Tailwind
    └── package.json         ← Dependencies & scripts
```

## 🎨 Key Features Implemented

✅ **Exact Design Match** - Pixel-perfect recreation of the original HTML design
✅ **Full Responsiveness** - Mobile, tablet, and desktop layouts
✅ **Interactive Elements**:
   - Dropdown resources menu (desktop)
   - Mobile hamburger navigation
   - 6 interactive conservation pillars with smooth image transitions
   - Case study modals with backdrop blur
   - Organization info modal in footer
✅ **Performance Optimized**:
   - Next.js Image component for lazy loading
   - Font optimization via Google Fonts
   - Code splitting by component
✅ **Custom Styling**:
   - Brand colors (Navy, Lime Green, Pastel)
   - Custom fonts (Plus Jakarta Sans, Inter)
   - Diagonal stripe effect in impact card
   - Section underlines
   - Custom scrollbar

## 🛠️ Available Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎯 What's Different from HTML?

1. **Component-Based** - Sections split into reusable React components
2. **Type-Safe** - TypeScript for better developer experience
3. **Optimized Images** - Next.js Image component for performance
4. **React State** - Interactive features use useState hooks
5. **SEO Ready** - Metadata configured in layout.tsx
6. **Production Ready** - Can deploy to Vercel, Netlify, or any Node.js host

## 🔧 Customization Tips

### Change Colors
Edit `tailwind.config.ts` → `theme.extend.colors`

### Change Content
Edit individual component files in `/components` folder

### Add New Sections
1. Create new component in `/components`
2. Import and add to `app/page.tsx`

### Update Metadata (SEO)
Edit `app/layout.tsx` → `metadata` object

### Add Static Assets
Place images, PDFs, etc. in `/public` folder
Reference as: `/filename.ext`

## 📸 Sections Overview

1. **Hero** - Full-screen hero with navigation overlay
2. **Intro** - 3-column text layout introducing the organization
3. **Impact Card** - Pastel green card with diagonal stripes showing statistics
4. **Spotlight** - Featured conservation story with image
5. **Expertise** - Interactive 6 conservation pillars (click to change right image)
6. **Case Studies** - Featured + 2-column grid, clickable for modals
7. **Footer** - Links and charity information

## 🌐 Deployment

### Deploy to Vercel (Recommended):
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms:
1. Run `npm run build`
2. Upload `.next` folder and `package.json`
3. Set build command: `npm run build`
4. Set start command: `npm start`

## ❓ Troubleshooting

**Port 3000 already in use?**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use different port
npm run dev -- -p 3001
```

**Images not loading?**
Check `next.config.ts` has the correct image domains configured.

**TypeScript errors?**
Run `npm install` to ensure all type definitions are installed.

## 📞 Support

For questions about:
- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev

---

**Ready to go! Run `npm run dev` to see your site! 🎉**
