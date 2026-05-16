# RubikPRO — Deployment Guide

## Quick Start (Local)

Just open `index.html` in any modern browser. No build step required.

For PWA/service worker to work, serve over HTTP:
```bash
# Python
python3 -m http.server 3000

# Node
npx serve .

# Or any static server
```
Then open http://localhost:3000

---

## Deploy to Vercel

### Option A: CLI
```bash
npm install -g vercel
cd rubik-trainer
vercel --prod
```

### Option B: GitHub Integration
1. Push repo to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repo
4. Framework: **Other** (static)
5. Root directory: `.` (or wherever the project is)
6. Deploy → Done

The `vercel.json` handles all routing and headers automatically.

---

## Deploy to GitHub Pages

```bash
# Initialize git
git init
git add .
git commit -m "RubikPRO v2 — initial commit"

# Add remote
git remote add origin https://github.com/276hz/rubik-trainer.git
git branch -M main
git push -u origin main
```

Then in GitHub repo → Settings → Pages:
- Source: Deploy from branch
- Branch: `main` / `/ (root)`
- Save

The app will be live at: `https://276hz.github.io/rubik-trainer/`

> Note: All paths in the app use relative URLs so it works under any base path.

---

## Deploy to Netlify

```bash
# CLI
npm install -g netlify-cli
netlify deploy --prod --dir .
```

Or drag-and-drop the folder at https://app.netlify.com/drop

---

## Environment

No build step. No npm packages. No dependencies to install.

The only external resources are:
- Google Fonts (cached by service worker after first load)

Everything else works 100% offline after first visit.

---

## PWA Installation

After visiting the deployed URL:
- **Chrome/Edge**: Click install icon in address bar
- **Safari (iOS)**: Share → Add to Home Screen
- **Android**: Browser prompts automatically

---

## Update Process

To update the app:
1. Make changes to files
2. Bump `CACHE_NAME` in `sw.js` (e.g. `rubikpro-v2.0.1`)
3. Redeploy
4. Users will get the update on next visit

---

## Performance Notes

- First load: fetches fonts from Google (cached thereafter)
- Subsequent loads: fully offline via service worker
- No JS framework overhead — pure vanilla JS
- Canvas rendering: 60fps on all modern devices
