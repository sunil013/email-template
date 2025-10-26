# GitHub Pages Deployment Guide

## Option 1: Automatic Deployment with GitHub Actions (Recommended)

This repository includes a GitHub Actions workflow that automatically deploys your app to GitHub Pages whenever you push to the `main` branch.

### Steps:

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **GitHub Actions**
   - The workflow will automatically deploy on the next push to `main`

3. **Access your app:**
   - Your app will be available at: `https://YOUR_USERNAME.github.io/email-template/`
   - It may take a few minutes for the first deployment

## Option 2: Manual Deployment with gh-pages

1. **Install dependencies (including gh-pages):**
   ```bash
   npm install
   ```

2. **Update the homepage in package.json:**
   Replace `YOUR_USERNAME` in package.json with your GitHub username:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/email-template"
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Option 3: Quick Deploy with Vercel/Netlify (Alternative)

### Vercel:
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy automatically

### Netlify:
1. Go to [netlify.com](https://netlify.com)
2. Add your GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

## Troubleshooting

### Build fails?
- Make sure all dependencies are installed: `npm install`
- Check that you're using Node.js 18 or higher

### Page shows 404?
- Wait a few minutes for the deployment to complete
- Check the repository name matches your GitHub Pages URL
- Ensure the `base` path in `vite.config.js` matches your repository name

### Assets not loading?
- Clear browser cache
- Check that the `base` path in `vite.config.js` is correct

