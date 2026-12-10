# Portfolio

A React + Vite portfolio website.

## Local development

```powershell
npm install
npm run dev
```

## Production check

```powershell
npm run check
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Keep the framework preset as **Vite**.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy. Vercel will automatically deploy future pushes to the production branch.

The included `vercel.json` provides the Vite build settings.

## Deploy to GitHub Pages

1. Create a GitHub repository for this portfolio and push the project to its `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. The included `.github/workflows/deploy-pages.yml` will build and publish `dist/` automatically.

The workflow is triggered on every push to `main` or through **Actions → Deploy Vite site to GitHub Pages → Run workflow**.

If the portfolio is hosted at `https://USERNAME.github.io/REPOSITORY-NAME/`, keep `base: './'` in `vite.config.js` so bundled assets use relative URLs.

## Project links

Live project URLs should replace the repository URLs in `src/components/projects/Projects.jsx` once each project has a public Vercel or GitHub Pages deployment.
