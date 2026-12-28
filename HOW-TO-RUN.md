# 🚀 How to Run Your BEL Trust Website

## Quick Start (Windows)

### Method 1: Double-Click Batch File (Easiest!)
1. Find `START-DEV-SERVER.bat` in your project folder
2. Double-click it
3. Your browser will open automatically to http://localhost:3000
4. The website is now running! 🎉

### Method 2: Using Terminal
1. Open PowerShell or Command Prompt
2. Navigate to your project folder:
   ```bash
   cd g:\beltrust
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to: http://localhost:3000

## 🎯 What You'll See

When the server starts, you'll see:
```
> beltrust@0.1.0 dev
> next dev

  ▲ Next.js 15.5.31
  - Local:        http://localhost:3000

 ✓ Starting...
 ✓ Ready in 2.1s
```

Then your website will be live at **http://localhost:3000**

## 📱 Testing on Different Devices

### On Your Computer
- Just open http://localhost:3000 in any browser

### On Your Phone (Same WiFi Network)
1. Find your computer's IP address:
   ```powershell
   ipconfig
   # Look for "IPv4 Address"
   ```
2. On your phone, open: http://YOUR-IP-ADDRESS:3000
   (e.g., http://192.168.1.100:3000)

## 🛑 How to Stop the Server

- Press `Ctrl + C` in the terminal
- Or just close the terminal window

## 🏗️ Building for Production

When you're ready to deploy:

```bash
# Build optimized production version
npm run build

# Test production build locally
npm start
```

## 🌐 Deploying to the Internet

### Option 1: Vercel (Recommended - Free!)
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Deploy:
   ```bash
   vercel
   ```
3. Follow the prompts - your site will be live in minutes!

### Option 2: Netlify
1. Push your code to GitHub
2. Connect your GitHub repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

### Option 3: Any Node.js Host
1. Run `npm run build`
2. Upload your project folder
3. Set start command: `npm start`
4. Set port: 3000

## 🔧 Troubleshooting

### "Port 3000 is already in use"
**Solution:** Use a different port:
```bash
npm run dev -- -p 3001
```
Then open: http://localhost:3001

### "Cannot find module 'next'"
**Solution:** Install dependencies:
```bash
npm install
```

### Images not showing
**Solution:** Check your internet connection (images load from Unsplash)

### TypeScript errors
**Solution:** Restart the dev server:
```bash
# Press Ctrl+C to stop
npm run dev
```

## 📝 Development Workflow

1. **Start Server**: `npm run dev`
2. **Make Changes**: Edit files in `components/` or `app/`
3. **See Changes**: Browser auto-refreshes (Hot Reload)
4. **Stop Server**: Press `Ctrl+C`

## 🎨 Customization Quick Links

Want to change something?

| What to Change | File to Edit |
|---------------|--------------|
| Colors | `tailwind.config.ts` |
| Content | Files in `components/` folder |
| Page Title/SEO | `app/layout.tsx` |
| Add new pages | Create in `app/` folder |
| Images | Put in `public/` folder |

## 💡 Pro Tips

1. **Keep the server running** while you edit - changes appear instantly
2. **Check the terminal** for error messages if something breaks
3. **Use browser DevTools** (F12) to inspect elements
4. **Clear browser cache** if styles don't update (Ctrl+Shift+R)

## 📚 Next Steps

- Read `QUICKSTART.md` for detailed project structure
- Read `CONVERSION-SUMMARY.md` to understand what was converted
- Read `README.md` for full documentation
- Check Next.js docs: https://nextjs.org/docs

---

## ✅ Checklist

Before you start:
- [ ] Node.js is installed
- [ ] You're in the `g:\beltrust` folder
- [ ] Run `npm install` (if you haven't)
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Enjoy your new Next.js website! 🎉

**Need help?** Check the troubleshooting section above or Next.js documentation.
