# 🚀 Quick Start - Deploy to Cloudflare Pages

## Fastest Way to Deploy (3 Steps)

### Option A: Drag & Drop (Easiest - 2 Minutes)

1. **Build the website:**
   ```bash
   npm install
   npm run build
   ```

2. **Go to Cloudflare:**
   - Visit: https://dash.cloudflare.com
   - Click **Pages** → **Create a project** → **Direct Upload**

3. **Upload:**
   - Drag the `dist` folder to upload area
   - Click **Deploy**
   - **Done!** Your site is live at `https://YOUR_PROJECT.pages.dev`

---

### Option B: Connect GitHub (Best for Updates)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Deploy real estate website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

2. **Connect to Cloudflare:**
   - Go to https://dash.cloudflare.com
   - **Pages** → **Create project** → **Connect to Git**
   - Select your repository

3. **Build Settings:**
   ```
   Build command: npm run build
   Build output: dist
   ```

4. **Deploy:**
   - Click **Save and Deploy**
   - Wait 2-3 minutes
   - **Done!** Auto-deploys on every git push

---

## ✅ After Deployment

### Your Live URLs:
- **Production**: `https://YOUR_PROJECT.pages.dev`
- **Each commit**: `https://COMMIT_HASH.YOUR_PROJECT.pages.dev`

### Test These:
- ✅ Click WhatsApp button → Opens WhatsApp
- ✅ Click Phone button → Opens dialer
- ✅ Navigate all pages
- ✅ Google Maps loads
- ✅ Google Sheets data appears (green banner)

---

## 🎯 Custom Domain (Optional)

1. **In Cloudflare Pages project:**
   - Go to **Custom domains**
   - Click **Set up a domain**
   - Add: `www.yourwebsite.com`

2. **Update DNS:**
   - Follow Cloudflare's instructions
   - Add CNAME record

3. **Wait 24 hours:**
   - SSL certificate auto-provisions
   - Site available at your domain

---

## 🔧 Before You Deploy

Make sure you've updated:
- [ ] `src/config.ts` - Your phone, WhatsApp, email
- [ ] `src/config.ts` - Your business name & address
- [ ] `src/config.ts` - Your broker name & RERA number
- [ ] Google Sheet - Add your properties
- [ ] Google Maps URL - Your office location

---

## 📊 What's Included

Your deployment includes:

### Performance:
- ✅ Global CDN (275+ locations)
- ✅ Automatic compression
- ✅ Image optimization
- ✅ Caching headers
- ✅ Fast builds (2-3 min)

### Security:
- ✅ Free SSL certificate
- ✅ DDoS protection
- ✅ Security headers
- ✅ HTTPS enforcement

### Features:
- ✅ Unlimited bandwidth
- ✅ Preview deployments
- ✅ Automatic builds
- ✅ Rollback anytime

---

## 🆘 Troubleshooting

### Build fails?
```bash
# Test locally first:
npm install
npm run build
```

### WhatsApp doesn't work?
- Check `src/config.ts`
- `whatsapp` should be: `"919876543210"` (no + or spaces)

### Pages not loading?
- Check `public/_redirects` file exists
- Should contain: `/*  /index.html  200`

### Need help?
- Read: `CLOUDFLARE_PAGES_DEPLOYMENT.md`
- Or check Cloudflare docs: https://developers.cloudflare.com/pages

---

## 🎉 You're All Set!

Your website is now:
- 🌍 **Live** on Cloudflare's global network
- ⚡ **Fast** with CDN caching
- 🔒 **Secure** with auto SSL
- 📱 **Mobile-optimized** everywhere
- 🔄 **Auto-updating** with Google Sheets

**Share your website and start getting property inquiries!**

---

## 💡 Quick Commands

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

**Need detailed deployment guide?** See `CLOUDFLARE_PAGES_DEPLOYMENT.md`
