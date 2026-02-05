# Kalp Design Studio - Netlify Deployment Guide

## Quick Deploy to Netlify

### Option 1: Deploy via Netlify Dashboard (Recommended)
1. Go to [netlify.com](https://www.netlify.com)
2. Sign up/Login
3. Click "Add new site" → "Import an existing project"
4. Connect your Git repository OR drag and drop the project folder
5. Netlify will automatically detect the settings
6. Click "Deploy site"

### Option 2: Deploy via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy

# For production
netlify deploy --prod
```

## Project Structure
```
kalp/
├── index.html
├── products.html
├── product-detail.html
├── workshops.html
├── workshop-detail.html
├── trainers.html
├── trainer-detail.html
├── about.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── (all images)
├── manrope_font/
│   └── (font files)
├── package.json
├── netlify.toml
└── README.md
```

## Configuration Files
- `netlify.toml` - Netlify configuration
- `package.json` - Node.js project metadata

## Notes
- This is a static site, no build process required
- All files are served as-is
- Netlify will automatically handle routing and caching
