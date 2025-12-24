# ⚡ Cloudflare Pages - Quick Reference Card

## 🚀 Deploy in 3 Steps

### Option 1: Drag & Drop
```bash
npm install && npm run build
```
→ Go to https://dash.cloudflare.com  
→ Pages → Create → Direct Upload  
→ Drag `dist` folder → Deploy  
→ **Live in 60 seconds!** ✅

### Option 2: GitHub
```bash
git push origin main
```
→ Go to https://dash.cloudflare.com  
→ Pages → Create → Connect to Git  
→ Select repo → Deploy  
→ **Auto-deploys on every push!** ✅

---

## 📋 Build Settings

| Setting | Value |
|---------|-------|
| Build command | `npm run build` |
| Build output | `dist` |
| Root directory | `/` |
| Node version | 18 |

---

## 🔧 Before Deploy Checklist

- [ ] Update `src/config.ts` (phone, email, address)
- [ ] Add properties to Google Sheet
- [ ] Test build: `npm run build`
- [ ] Test locally: `npm run preview`
- [ ] WhatsApp format: `919876543210` (no + or spaces)

---

## 🌐 Your URLs

```
Production: https://YOUR_PROJECT.pages.dev
Custom:     https://www.yourwebsite.com
Preview:    https/COMMIT.YOUR_PROJECT.pages.dev
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `wrangler.toml` | Cloudflare config |
| `public/_headers` | Caching & security |
| `public/_redirects` | SPA routing |
| `src/config.ts` | **Your business info** ⭐ |

---

## 🔄 Update Content

### Business Info:
Edit: `src/config.ts` → Build → Deploy

### Properties:
Edit: Google Sheet → Refresh page → **Done!** ✨

---

## 🆘 Quick Fixes

### Build fails?
```bash
npm install
npm run build
# Check logs
```

### WhatsApp broken?
```typescript
// src/config.ts
whatsapp: "919876543210" // No + or spaces!
```

### 404 errors?
Check: `public/_redirects` contains:
```
/*  /index.html  200
```

---

## 💡 Pro Tips

- ✅ Use Git for auto-deploys
- ✅ Every PR gets preview URL
- ✅ Google Sheets = instant updates
- ✅ Rollback anytime
- ✅ Custom domain = free
- ✅ 100% FREE hosting

---

## 📚 Full Guides

- Quick: `DEPLOY_QUICK_START.md`
- Detailed: `CLOUDFLARE_PAGES_DEPLOYMENT.md`
- Config: `HOW_TO_UPDATE_CONFIG.md`

---

## ✅ Post-Deploy Tests

- [ ] Homepage loads
- [ ] All pages work
- [ ] WhatsApp button works
- [ ] Phone button works
- [ ] Google Maps loads
- [ ] Mobile responsive
- [ ] Google Sheets data shows

---

## 🎉 You're Done!

**Build**: 420 KB (125 KB gzipped)  
**Deploy time**: 2-3 minutes  
**Locations**: 275+ worldwide  
**Cost**: $0 FREE

**Deploy now! 🚀**
