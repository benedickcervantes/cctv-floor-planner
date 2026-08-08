# CCTV Floor Planner

Browser tool to place cameras / NVRs on a floor plan, aim FOV, multi-page layouts, and export a one-page A4 audit PDF.

## Folder layout

```text
cctv-floor-plan/
  public/                 ← deploy this (Vercel outputDirectory)
    index.html
    assets/
      floor-plan.pdf
      hikvision-*.png
  server.js               ← local only
  vercel.json
  package.json
  Open-CCTV-Plan.bat
  README.md
```

## Local run

```bash
npm start
```

Open [http://localhost:8765/](http://localhost:8765/)

Or double-click `Open-CCTV-Plan.bat`.

## Deploy on Vercel

### Option A — Dashboard (easiest)

1. Push this repo to GitHub (or import the folder)
2. [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Settings should pick up `vercel.json`:
   - **Output Directory:** `public`
   - No framework / empty build is fine
4. **Deploy**

Live URL will look like: `https://your-project.vercel.app/`

### Option B — CLI

```bash
npm i -g vercel
cd cctv-floor-plan
vercel
# production:
vercel --prod
```

### After deploy checklist

- [ ] Open `/` — app loads
- [ ] Default plan (`assets/floor-plan.pdf`) + camera/NVR icons show
- [ ] Upload floor plan, Save, Export PDF
- [ ] Multi-page + Linked NVR still work

**Note:** User layouts stay in **browser localStorage** on that Vercel domain. Export JSON for backup / another PC.

## Features

- Multi-page plans, multi-NVR, FOV, labels, lock
- Save → user default layout + plan picture
- Export/Import JSON, Export PDF (view-option gate)
- Defaults shipped in `public/assets/`; customs in localStorage
