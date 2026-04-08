# TecDoc Website - Netlify Deployment Guide

This project is built with **React** and **Vite**, which is the modern standard for fast, high-performance websites. Netlify is perfectly compatible with this format.

## 🚀 Quick Deploy to Netlify

### Step 1: Prepare your code
If you are working locally, ensure you have run:
```bash
npm install
```

### Step 2: Build the project
Run the build command to generate the production-ready files:
```bash
npm run build
```
This will create a folder named `dist` in your project root.

### Step 3: Deploy to Netlify
There are two ways to do this:

#### Method A: Netlify Drop (Easiest)
1. Open [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the **`dist`** folder (not the whole project, just the `dist` folder) into the browser window.
3. Your site will be live instantly!

#### Method B: Connect to GitHub (Recommended for updates)
1. Push your code to a GitHub repository.
2. Log in to Netlify and click **"Add new site"** > **"Import an existing project"**.
3. Select your GitHub repo.
4. Netlify will automatically detect the settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. Click **"Deploy site"**. Every time you push code to GitHub, Netlify will automatically update your website.

## 🛠 Included Netlify Configurations
I have already added the following files to ensure your site works perfectly on Netlify:
- `netlify.toml`: Configures redirects so that refreshing the page doesn't cause a 404 error.
- `public/_redirects`: A fallback redirect file for extra compatibility.

## 📱 Contact Information
To change the phone number or address, simply edit the text in `src/App.tsx`. The code is well-commented to help you find the right lines.
