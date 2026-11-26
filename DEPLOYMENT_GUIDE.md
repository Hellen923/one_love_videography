# 🚀 Deployment Guide - One Love Video & Photography

This guide will walk you through deploying your website to GitHub and Netlify.

---

## 📋 Prerequisites

Before you start, make sure you have:
- [ ] Git installed on your computer
- [ ] A GitHub account (free)
- [ ] A Netlify account (free)

---

## 🔧 Step 1: Install Git (If Not Already Installed)

### Windows:
1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. Use default settings (just click "Next" through the installation)
4. Restart your computer

### Verify Git is installed:
```bash
git --version
```
You should see something like: `git version 2.x.x`

---

## 📦 Step 2: Initialize Git Repository

Open Command Prompt or Terminal in your project folder and run these commands:

```bash
# Initialize Git repository
git init

# Check the status of your files
git status

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit - One Love Photography Website"

# Set the main branch
git branch -M main
```

---

## 🌐 Step 3: Create GitHub Repository

1. **Go to GitHub**: https://github.com
2. **Sign up or Log in**
3. **Click the "+" icon** in the top right corner
4. **Select "New repository"**
5. **Fill in the details**:
   - Repository name: `one-love-photography` (or any name you like)
   - Description: `Professional photography and videography website for One Love`
   - Choose: **Public** (so it's accessible)
   - **DON'T** check "Initialize with README" (we already have files)
6. **Click "Create repository"**

---

## 📤 Step 4: Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/one-love-photography.git

# Push your code to GitHub
git push -u origin main
```

**Replace `YOUR-USERNAME`** with your actual GitHub username!

### If you get an error about authentication:
1. GitHub may ask you to log in
2. Use your GitHub username and password
3. Or set up a Personal Access Token (GitHub will guide you)

---

## 🎯 Step 5: Deploy to Netlify

### Method A: Connect GitHub to Netlify (Recommended)

1. **Go to Netlify**: https://www.netlify.com
2. **Sign up or Log in** (you can use your GitHub account)
3. **Click "Add new site"**
4. **Select "Import an existing project"**
5. **Choose "GitHub"** as your Git provider
6. **Authorize Netlify** to access your GitHub account
7. **Select your repository**: `one-love-photography`
8. **Configure build settings**:
   - Build command: (leave empty)
   - Publish directory: `.` (just a dot)
9. **Click "Deploy site"**

🎉 **Your site is now deploying!** It will take 1-2 minutes.

### Method B: Drag & Drop (Quick Alternative)

1. **Go to Netlify**: https://www.netlify.com
2. **Sign up or Log in**
3. **Click "Add new site"** > "Deploy manually"
4. **Drag your project folder** into the upload area
5. **Wait for deployment** (1-2 minutes)

---

## ✅ Step 6: Your Site is Live!

After deployment, Netlify will give you a URL like:
```
https://random-name-123456.netlify.app
```

### Customize Your Domain Name:

1. In Netlify dashboard, click on your site
2. Go to **"Site settings"**
3. Click **"Change site name"**
4. Enter: `onelove-photography` (or your preferred name)
5. Your new URL: `https://onelove-photography.netlify.app`

---

## 🔄 Step 7: Making Updates

Whenever you make changes to your website:

```bash
# Check what files changed
git status

# Add all changed files
git add .

# Commit with a message describing what you changed
git commit -m "Updated pricing and contact information"

# Push to GitHub
git push
```

**If connected to Netlify via GitHub**, your site will **automatically update** in 1-2 minutes! 🎉

---

## 🌍 Optional: Add a Custom Domain

### If you have your own domain (e.g., onelovephotography.com):

1. In Netlify dashboard, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow Netlify's instructions to update your domain's DNS settings
5. Wait 24-48 hours for DNS propagation

### Where to buy domains:
- Namecheap: https://www.namecheap.com
- Google Domains: https://domains.google
- GoDaddy: https://www.godaddy.com
- Hover: https://www.hover.com

---

## 📧 Enable Contact Form Submissions

To make your contact forms work with Netlify Forms:

1. In `index.html` and `booking.html`, find the `<form>` tags
2. Add these attributes:
```html
<form ... netlify netlify-honeypot="bot-field" name="contact">
```

3. Commit and push changes:
```bash
git add .
git commit -m "Added Netlify form support"
git push
```

4. After deployment, go to Netlify dashboard > **Forms**
5. You'll see all form submissions there!
6. Set up **email notifications** in Forms settings

---

## 🛠️ Troubleshooting

### Git Issues:

**Problem**: `fatal: not a git repository`
```bash
# Solution: Make sure you're in the right folder
cd "C:\Users\THINKPAD\Desktop\One love Videograpy"
git init
```

**Problem**: `failed to push some refs`
```bash
# Solution: Pull first, then push
git pull origin main --rebase
git push
```

### Netlify Issues:

**Problem**: Site not updating after push
- Wait 2-3 minutes for build to complete
- Check "Deploys" tab in Netlify dashboard
- Clear browser cache (Ctrl+F5)

**Problem**: 404 errors on some pages
- Make sure all HTML files are committed to Git
- Check file names are correct (case-sensitive)

---

## 📱 Testing Your Live Site

After deployment, test these:
- ✅ All pages load correctly
- ✅ Navigation works
- ✅ Forms submit (check Netlify Forms dashboard)
- ✅ Images display properly
- ✅ Site works on mobile devices
- ✅ All links work

---

## 🎓 Useful Git Commands

```bash
# View commit history
git log --oneline

# See what changed in files
git diff

# Undo changes to a file (before commit)
git checkout -- filename.html

# Create a new branch for testing
git checkout -b test-changes

# Switch back to main branch
git checkout main

# Delete a branch
git branch -d test-changes
```

---

## 📞 Need Help?

- **Git Help**: https://git-scm.com/doc
- **GitHub Help**: https://docs.github.com
- **Netlify Help**: https://docs.netlify.com
- **Netlify Support**: https://www.netlify.com/support/

---

## 🎉 Congratulations!

Your website is now live on the internet! 🌍

Share your URL:
- 📱 On social media
- 📧 In your email signature
- 💼 On business cards
- 🎨 With potential clients

---

**Built with ❤️ by One Love Video & Photography**
