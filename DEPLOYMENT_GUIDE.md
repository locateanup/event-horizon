# Deployment Guide — Event Horizon

Complete step-by-step instructions to deploy your Event Horizon site to various platforms.

## Prerequisites

Before deploying, make sure your site builds successfully locally:

```bash
npm install
npm run build
```

The output directory will be `out/` which contains all static files.

---

## Option 1: GitHub Pages (Free)

### Method A: Automatic Deployment with GitHub Actions

1. **Create a GitHub Repository**
   - Go to https://github.com/new
   - Choose a repository name (e.g. `my-blog`)
   - Make it public
   - Click "Create repository"

2. **Push Your Code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/my-blog.git
   git push -u origin main
   ```

3. **Configure GitHub Pages**
   - Go to Repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `/ (root)`
   - Click Save

4. **Result**
   - GitHub Actions builds and deploys automatically on every push to `main`
   - Your site will be live at: `https://YOUR_USERNAME.github.io/my-blog/`

### Method B: Manual Deployment

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add a deploy script to package.json**
   ```json
   "scripts": {
     "deploy": "next build && gh-pages -d out"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### Custom Domain

1. Add a `CNAME` file to `public/`:
   ```
   yourdomain.com
   ```

2. In GitHub: Settings → Pages → Custom domain → enter your domain → Enforce HTTPS

3. Point your domain's DNS to GitHub Pages:
   ```
   A  @  185.199.108.153
   A  @  185.199.109.153
   A  @  185.199.110.153
   A  @  185.199.111.153
   ```

---

## Option 2: Vercel (Recommended)

**Best for:** Zero-config deploys, automatic CI/CD, best Next.js performance.

1. Go to https://vercel.com and sign up with GitHub
2. Click "Add New Project" → import your repository
3. Configure:
   - Framework: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `out`
4. Click Deploy

Your site is live at `https://your-repo.vercel.app`. Connect a custom domain under Project Settings → Domains.

---

## Option 3: Netlify

### Drag & Drop (Quickest)

1. Run `npm run build`
2. Go to https://app.netlify.com
3. Drag and drop the `out/` folder onto the deploy area
4. Done — your site is live instantly

### Git Integration

1. Go to https://app.netlify.com → "Add new site" → "Import an existing project"
2. Connect your repository
3. Configure:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Click Deploy

Netlify rebuilds automatically on every push. Add a custom domain under Site Settings → Domain Management.

---

## Option 4: Cloudflare Pages

1. Go to https://pages.cloudflare.com
2. Click "Create a project" → connect your repository
3. Configure:
   - Framework: `Next.js`
   - Build command: `npm run build`
   - Build output directory: `out`
4. Click Save and Deploy

Your site is live at `https://your-project.pages.dev`. Add a custom domain in the Custom Domains section.

---

## Option 5: Self-Hosted (VPS/Nginx)

1. **Build**
   ```bash
   npm run build
   ```

2. **Upload to your server**
   ```bash
   scp -r out/* user@your-server.com:/var/www/yourdomain.com/
   ```

3. **Nginx config**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;
       root /var/www/yourdomain.com;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }

       error_page 404 /404.html;
   }
   ```

4. **HTTPS with Let's Encrypt**
   ```bash
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

---

## DNS Quick Reference

**Vercel / Netlify (CNAME):**
```
CNAME  www  your-project.vercel.app
CNAME  @    your-project.vercel.app
```

**Cloudflare Pages:**
```
CNAME  @    your-project.pages.dev
CNAME  www  your-project.pages.dev
```

**GitHub Pages (A records):**
```
A  @  185.199.108.153
A  @  185.199.109.153
A  @  185.199.110.153
A  @  185.199.111.153
```

---

## SSL / HTTPS

All recommended platforms provide free, automatic SSL:

| Platform | SSL |
|---|---|
| GitHub Pages | ✅ Automatic |
| Vercel | ✅ Automatic |
| Netlify | ✅ Automatic |
| Cloudflare Pages | ✅ Automatic |
| Self-hosted | 🔧 Use Let's Encrypt (certbot) |

---

## Troubleshooting

**Build fails:**
```bash
rm -rf .next out node_modules
npm install
npm run build
```

**404 errors after deploy:**
- Confirm the `out/` directory is what's being served
- Test locally with `npx serve out`

**Custom domain not working:**
- DNS changes can take up to 48 hours to propagate
- Verify records with `nslookup yourdomain.com`

**HTTPS not working:**
- Wait 5–30 minutes for the SSL certificate to provision
- Try in an incognito window

---

## Useful Links

- Next.js docs: https://nextjs.org/docs
- Vercel docs: https://vercel.com/docs
- Netlify docs: https://docs.netlify.com
- Cloudflare Pages docs: https://developers.cloudflare.com/pages
- GitHub Pages docs: https://docs.github.com/en/pages
