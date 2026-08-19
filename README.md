# Vijay Shinde — bio site

A Vite + React project. Fastest way to get it live is Vercel (free, ~5 minutes, no coding).

## Option A — Vercel via GitHub (recommended)

1. Create a free account at https://vercel.com (sign in with GitHub).
2. Create a new repository on https://github.com/new (e.g. `vijay-bio-site`), keep it public or private, no need to add a README/gitignore there.
3. On your computer, unzip this project, then in a terminal inside the folder run:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/vijay-bio-site.git
   git push -u origin main
   ```
4. In Vercel, click "Add New Project", pick this repository. Vercel auto-detects Vite — leave the defaults and click Deploy.
5. You'll get a live URL like `vijay-bio-site.vercel.app` in under a minute. Add a custom domain later from the project's Settings → Domains if you have one.

## Option B — Netlify Drop (no Git required)

1. On your computer, unzip this project and open a terminal in the folder.
2. Install dependencies and build:
   ```
   npm install
   npm run build
   ```
3. Go to https://app.netlify.com/drop and drag the generated `dist` folder onto the page. It deploys instantly with a live URL.

## Local preview

```
npm install
npm run dev
```
Opens at http://localhost:5173
