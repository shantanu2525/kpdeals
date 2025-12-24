# ✅ Google Sheets Connected Successfully!

## Sheet ID: `1VevrSbXngeU4bciCW7nP8cI2lUSXknwefwXUsFDHI9E`

Your website is now configured to pull **Properties** and **Locations** data dynamically from your Google Sheet.

---

## 📋 Required Sheet Structure

Your Google Sheet must have **TWO sheets (tabs)** with these exact names:

### Sheet 1: **Properties**

**Columns (in this exact order):**

| Column # | Name | Example Value | Description |
|----------|------|---------------|-------------|
| A (1) | ID | 1 | Unique property ID (number) |
| B (2) | Title | 2 BHK Flat for Sale in Tarabai Park | Property title |
| C (3) | Type | Flat | Options: Flat, Independent House, Villa, Plot |
| D (4) | Status | For Sale | Options: For Sale, Sold |
| E (5) | Price | ₹45,00,000 | Price text (can include "Contact for Price") |
| F (6) | Location | Tarabai Park, Kolhapur | Area name with city |
| G (7) | Bedrooms | 2 | Number of bedrooms |
| H (8) | Bathrooms | 2 | Number of bathrooms |
| I (9) | Area | 950 sq.ft | Area with unit |
| J (10) | Floor | 3/5 | Floor number / Total floors |
| K (11) | Parking | 2-Wheeler | Parking details |
| L (12) | Furnishing | Semi-Furnished | Furnishing status |
| M (13) | Age | 5 Years | Property age |
| N (14) | Images | https://url1.jpg,https://url2.jpg | Comma-separated image URLs |
| O (15) | Description | Spacious 2BHK flat... | Full property description |
| P (16) | Featured | TRUE | TRUE/FALSE or YES/NO (for homepage) |

### Sheet 2: **Locations**

**Columns (in this exact order):**

| Column # | Name | Example Value | Description |
|----------|------|---------------|-------------|
| A (1) | Name | Tarabai Park | Area name |
| B (2) | Description | One of Kolhapur's premium residential localities... | Area description |
| C (3) | PropertyTypes | 2/3 BHK Flats, Villas | Types of properties available |
| D (4) | Highlight | Premium residential locality | Key highlight |

---

## 🔧 Publishing Your Google Sheet

To make your data accessible to the website:

1. Open your Google Sheet
2. Click **File** → **Share** → **Publish to web**
3. Select **Entire Document**
4. Click **Publish**
5. Leave the sheet published (don't unpublish it)

**Important:** The sheet must remain published for the website to fetch data.

---

## 🎯 How It Works

1. **Website loads** → Attempts to fetch data from Google Sheets
2. **If successful** → Shows live data with "🟢 Live data from Google Sheets" banner
3. **If fails** → Falls back to static data automatically
4. **Manual refresh** → Click the refresh button to reload latest data

---

## 📸 Image URLs for Properties

For property images, you can use:

1. **Google Drive:**
   - Upload images to Google Drive
   - Right-click → Share → Anyone with the link can view
   - Use this format: `https://drive.google.com/uc?id=FILE_ID`

2. **Image Hosting Services:**
   - imgur.com
   - imgbb.com
   - cloudinary.com

3. **Direct URLs:**
   - Any public image URL ending in .jpg, .png, .webp

**Format in sheet:** Separate multiple URLs with commas (no spaces)
```
https://example.com/img1.jpg,https://example.com/img2.jpg,https://example.com/img3.jpg
```

---

## ✨ Example Row for Properties Sheet

```
1 | 3 BHK Flat for Sale in Rajarampuri | Flat | For Sale | ₹65,00,000 | Rajarampuri, Kolhapur | 3 | 2 | 1200 sq.ft | 4/6 | 2-Wheeler | Semi-Furnished | 3 Years | https://example.com/img1.jpg,https://example.com/img2.jpg | Beautiful 3BHK flat in prime location with all amenities. | TRUE
```

---

## ✨ Example Row for Locations Sheet

```
Rajarampuri | One of Kolhapur's largest residential areas with excellent connectivity and modern amenities. | 1/2/3 BHK Flats, Independent Houses | Excellent connectivity & amenities
```

---

## 🔄 Updating Content

To update your website content:

1. Edit your Google Sheet (add/remove/modify rows)
2. Save changes
3. Wait 5-10 seconds for Google to process
4. Refresh your website (or click the manual refresh button)
5. New content appears automatically!

**No rebuilding or redeployment needed!** ✨

---

## 🐛 Troubleshooting

**Problem:** Website shows static data instead of Google Sheets data

**Solutions:**
1. Make sure your Google Sheet is **published to web**
2. Check that sheet names are exactly **"Properties"** and **"Locations"**
3. Verify column order matches the structure above
4. Open browser console (F12) to check for errors
5. Try clicking the manual refresh button

**Problem:** Images not showing

**Solutions:**
1. Ensure image URLs are publicly accessible
2. Check URLs end with image extensions (.jpg, .png, etc.)
3. For Google Drive images, use the proper sharing format
4. Test image URLs by opening them in a new browser tab

---

## 📞 Support

If you need to modify the Google Sheet integration, edit:
- `src/services/googleSheets.ts` - Main integration code
- `src/hooks/useSheetData.ts` - Data loading logic

Current Sheet ID: **1VevrSbXngeU4bciCW7nP8cI2lUSXknwefwXUsFDHI9E**

---

**Your website is ready to go! Just add your data to the Google Sheet and it will appear on the website automatically.** 🎉
