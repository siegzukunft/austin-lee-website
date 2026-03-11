# Austin Lee — Personal Website

A React personal website built with Vite, using content from your resume and semester update.

## Run locally

```bash
cd austin-lee-website
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Customize

- **Contact:** Edit `src/components/Contact.jsx` to add your real email and LinkedIn URL.
- **Content:** Update sections in `src/components/` (About, Education, Leadership, Research, Skills) as needed.
- **Styling:** Colors and fonts are in `src/index.css` (CSS variables).

## Push to GitHub

In your terminal (from this project folder):

```bash
cd /Users/austin/austin-lee-website
git init
git add .
git commit -m "Initial commit: Austin Lee personal website"
```

Create a new repository on [github.com/new](https://github.com/new) (e.g. name: `austin-lee-website`, leave it empty—no README). Then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/austin-lee-website.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

**If GitHub already shows "no files" or the wrong content:** you may have pushed from the wrong folder. Run these from **inside** the project (not your home folder):

```bash
cd /Users/austin/austin-lee-website
git remote set-url origin https://github.com/YOUR_USERNAME/austin-lee-website.git
git push -u origin main
```

If the repo on GitHub already has a different (empty) history, use: `git push -u origin main --force` to replace it with this project’s commits. (Only do this if the GitHub repo is meant to be this website and has no important content.)

## Deploy on Vercel

1. Push this repo to GitHub (see above).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New Project** and import this repository.
4. Vercel will detect Vite; leave **Build Command** as `npm run build` and **Output Directory** as `dist`.
5. Click **Deploy**. You’ll get a URL like `austin-lee-website-xxx.vercel.app`.

## Tech

- React 18
- Vite 5
- No UI framework — custom CSS with a dark, editorial theme (DM Serif Display + Source Sans 3).
