# 🚀 Cloudflare Pages Deployment Guide

This website is optimized for deployment on Cloudflare Pages.

---

## ⚡ Quick Deploy

### Method 1: Deploy via GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to **Pages** → **Create a project**
   - Select **Connect to Git**
   - Choose your GitHub repository
   - Click **Begin setup**

3. **Configure Build Settings:**
   ```
   Project name: kolhapur-property-deals
   Production branch: main
   Build command: npm run build
   Build output directory: dist
   ```

4. **Environment Variables (Optional):**
   - None required! Sheet ID is already configured in `src/config.ts`

5. **Deploy:**
   - Click **Save and Deploy**
   - Wait 2-3 minutes for deployment
   - Your site will be live at: `https://YOUR_PROJECT.pages.dev`

---

### Method 2: Direct Upload (Drag & Drop)

1. **Build locally:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload to Cloudflare:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to **Pages** → **Create a project**
   - Select **Direct Upload**
   - Drag the entire `dist` folder
   - Click **Deploy**

3. **Done!**
   - Your site will be live in seconds

---

### Method 3: Wrangler CLI

1. **Install Wrangler:**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

3. **Create Pages project:**
   ```bash
   wrangler pages project create kolhapur-property-deals
   ```

4. **Deploy:**
   ```bash
   npm run build
   wrangler pages deploy dist --project-name=kolhapur-property-deals
   ```

---

## 🔧 Configuration Files

### `wrangler.toml`
Cloudflare Pages configuration file with build settings.

### `public/_headers`
Security and caching headers:
- **Security**: XSS protection, frame options, content type
- **Caching**: Images and fonts cached for 1 year
- **HTML**: Always fresh (no cache)

### `public/_redirects`
SPA routing configuration:
- All routes serve `index.html` for client-side routing
- Enables seamless page navigation

---

## 🌐 Custom Domain Setup

1. **Add custom domain:**
   - In Cloudflare Pages project settings
   - Click **Custom domains** → **Set up a domain**
   - Enter your domain: `www.yourwebsite.com`
   - Follow DNS setup instructions

2. **SSL Certificate:**
   - Automatically provisioned by Cloudflare
   - Usually active within 24 hours

3. **Force HTTPS:**
   - Enabled by default on Cloudflare Pages
   - All HTTP requests redirect to HTTPS

---

## 🚀 Performance Features

### Cloudflare Pages Benefits:
- ✅ **Global CDN**: Content served from 275+ locations
- ✅ **Fast builds**: Typically 2-3 minutes
- ✅ **Auto SSL**: Free SSL certificates
- ✅ **DDoS protection**: Built-in security
- ✅ **Unlimited bandwidth**: No limits on traffic
- ✅ **Preview deployments**: Every git push gets a preview URL

### Our Optimizations:
- ✅ **Single file build**: Ultra-fast loading
- ✅ **Compressed assets**: Gzipped ~125 KB
- ✅ **Lazy loading**: Images load on demand
- ✅ **Caching headers**: Optimized cache strategy

---

## 🔄 Continuous Deployment

### Automatic Deployments:
Every push to `main` branch automatically:
1. Triggers a new build
2. Runs `npm run build`
3. Deploys to production
4. Updates your live site

### Preview Deployments:
Every pull request gets:
- Unique preview URL
- Full build and deploy
- Perfect for testing changes

---

## 📊 Analytics & Monitoring

### Enable Web Analytics (Free):
1. In Cloudflare Pages project
2. Go to **Web Analytics**
3. Click **Enable**
4. Add provided script to `index.html`

### Features:
- Real-time visitor tracking
- Page views and unique visitors
- Referrer tracking
- Device and browser stats
- **100% privacy-friendly** (no cookies)

---

## 🛠️ Environment Variables

### Set via Cloudflare Dashboard:
1. Project settings → **Environment variables**
2. Add variables for production/preview

### Example (if needed in future):
```
VITE_GOOGLE_ANALYTICS_ID = "G-XXXXXXXXXX"
VITE_API_URL = "https://api.example.com"
```

**Note:** Currently no environment variables needed!

---

## 🔍 Troubleshooting

### Build Fails:
```bash
# Check locally first:
npm install
npm run build

# If it works locally, check Cloudflare build logs
```

### Routes Not Working:
- Verify `public/_redirects` file exists
- Check SPA routing is enabled

### Headers Not Applied:
- Verify `public/_headers` file exists
- Check syntax matches Cloudflare format

### 404 Errors:
- Ensure `_redirects` has: `/*  /index.html  200`
- Clear Cloudflare cache

---

## 📱 Mobile Testing

Test on Cloudflare Pages preview:
```
https://[COMMIT_HASH].[PROJECT].pages.dev
```

Every commit gets a unique URL for testing!

---

## 🎯 Build Settings Summary

| Setting | Value |
|---------|-------|
| **Framework** | Vite |
| **Build command** | `npm run build` |
| **Build output** | `dist` |
| **Node version** | 18 (from `.node-version`) |
| **Package manager** | npm |
| **Root directory** | `/` |

---

## 💾 Cloudflare Pages vs Traditional Hosting

| Feature | Cloudflare Pages | Traditional |
|---------|------------------|-------------|
| **SSL** | ✅ Free automatic | ❌ Manual setup |
| **CDN** | ✅ Built-in global | ❌ Extra cost |
| **Deployments** | ✅ Git-based auto | ❌ Manual FTP |
| **Previews** | ✅ Every PR | ❌ None |
| **Bandwidth** | ✅ Unlimited | ❌ Limited |
| **Price** | ✅ Free | ❌ $5-20/mo |

---

## 🔐 Security Headers Explained

Our `_headers` file includes:

```
X-Frame-Options: DENY
```
Prevents clickjacking attacks

```
X-Content-Type-Options: nosniff
```
Prevents MIME-type sniffing

```
X-XSS-Protection: 1; mode=block
```
Enables browser XSS protection

```
Referrer-Policy: strict-origin-when-cross-origin
```
Controls referrer information

---

## 📈 Performance Metrics

Expected Lighthouse scores on Cloudflare Pages:

- **Performance**: 95-100
- **Accessibility**: 90-100
- **Best Practices**: 95-100
- **SEO**: 95-100

Test at: [PageSpeed Insights](https://pagespeed.web.dev/)

---

## 🚦 Deployment Checklist

Before deploying:

- [ ] Test locally: `npm run build && npm run preview`
- [ ] Update `src/config.ts` with your business info
- [ ] Update Google Sheet ID if using different sheet
- [ ] Test all contact buttons (phone, WhatsApp)
- [ ] Verify Google Maps shows correct location
- [ ] Check mobile responsiveness
- [ ] Test all page navigation
- [ ] Verify property images load

After deploying:

- [ ] Test live URL
- [ ] Check all contact forms work
- [ ] Verify WhatsApp links open correctly
- [ ] Test phone number click-to-call
- [ ] Check Google Sheets integration
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Enable Web Analytics (optional)

---

## 🎉 You're Live!

Once deployed, your website will be:
- ⚡ Blazing fast (global CDN)
- 🔒 Secure (auto SSL)
- 📱 Mobile-optimized
- 🌍 Available worldwide
- 🔄 Auto-updating (with Git)

### Share Your Website:
```
https://YOUR_PROJECT.pages.dev
```

Or with custom domain:
```
https://www.yourwebsite.com
```

---

## 💡 Pro Tips

1. **Use Git branches** for testing changes
2. **Preview deployments** before merging to main
3. **Set up alerts** in Cloudflare for build failures
4. **Monitor Web Analytics** to understand visitors
5. **Update Google Sheets** - no redeploy needed!

---

## 📞 Support

- **Cloudflare Docs**: https://developers.cloudflare.com/pages
- **Community**: https://community.cloudflare.com
- **Status**: https://www.cloudflarestatus.com

---

**Happy Deploying! 🚀**

Your real estate website is now ready for Cloudflare Pages!
