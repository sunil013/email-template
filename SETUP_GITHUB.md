# Quick Setup Guide for GitHub Pages

## 🚀 Deployment Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Update Homepage URL
Edit `package.json` and replace `YOUR_USERNAME` with your GitHub username:
```json
"homepage": "https://YOUR_USERNAME.github.io/email-template"
```

### Step 3: Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Email Timings Generator"
```

### Step 4: Push to GitHub
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/email-template.git
git branch -M main
git push -u origin main
```

### Step 5: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **GitHub Actions**
4. Click **Save**

### Step 6: Wait for Deployment
- GitHub Actions will automatically build and deploy your app
- It usually takes 1-2 minutes
- Your app will be live at: `https://YOUR_USERNAME.github.io/email-template/`

---

## 📝 Alternative: Manual Deployment

If you prefer manual deployment:

```bash
npm run deploy
```

Then go to Settings → Pages and select the `gh-pages` branch as the source.

---

## 🎉 Your App is Live!

Once deployed, share this link:
```
https://YOUR_USERNAME.github.io/email-template/
```

