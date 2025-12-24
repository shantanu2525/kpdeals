# 🎯 How to Update Your Website Configuration

## Quick Start

All business information (phone, WhatsApp, email, address, etc.) is centralized in **ONE FILE**:

### 📁 **`src/config.ts`**

Open this file and update your information. Save it, and ALL changes will automatically appear throughout the entire website!

---

## ⚡ What Can You Change?

### 1. **CONTACT INFORMATION** ⭐ (Most Important)

```typescript
contact: {
  phone: "+91 98765 43210",              // Your phone number
  phoneDisplay: "+91 98765 43210",       // How it displays
  
  whatsapp: "919876543210",              // WhatsApp (NO SPACES, NO +)
  whatsappDisplay: "+91 98765 43210",    // How WhatsApp displays
  
  email: "contact@yourcompany.com",      // Your email
```

#### ⚠️ WhatsApp Format is CRITICAL:
- ✅ **Correct:** `"919876543210"` (country code + number, no + or spaces)
- ❌ **Wrong:** `"+91 98765 43210"` or `"98765 43210"`

---

### 2. **BUSINESS NAME & TAGLINE**

```typescript
businessName: "Kolhapur Property Deals",
tagline: "Trusted Property Deals in Kolhapur",
```

**Appears in:**
- Website header/logo
- Page titles
- Footer
- Meta tags (SEO)

---

### 3. **OFFICE ADDRESS**

```typescript
address: {
  street: "Shop No. 12, Mahadwar Road",
  area: "Near RTO Office",
  city: "Kolhapur",
  state: "Maharashtra",
  pincode: "416012",
  full: "Shop No. 12, Mahadwar Road, Near RTO Office, Kolhapur - 416012"
}
```

**Appears in:**
- Contact page
- Footer
- Google Maps location

---

### 4. **GOOGLE MAPS** 🗺️

```typescript
mapEmbedUrl: "https://www.google.com/maps/embed?pb=...",
mapLink: "https://goo.gl/maps/YourMapLink",
```

#### How to Get Your Map Embed URL:
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your office location
3. Click **"Share"** button
4. Click **"Embed a map"** tab
5. Copy the URL from `src="..."` in the iframe code
6. Paste it in `mapEmbedUrl`

---

### 5. **WORKING HOURS**

```typescript
workingHours: {
  weekdays: "Monday - Saturday: 9:00 AM - 8:00 PM",
  sunday: "Sunday: 10:00 AM - 6:00 PM"
}
```

---

### 6. **BROKER DETAILS**

```typescript
broker: {
  name: "Rajesh Kumar Patil",           // Broker's name
  title: "Licensed Real Estate Broker",
  experience: "12+ years",              // Years of experience
  reraNumber: "A52000012345",           // Your RERA registration number
  reraLink: "https://maharera.mahaonline.gov.in/",
  specialization: "Kolhapur Residential Properties"
}
```

**Appears in:**
- About Us page
- Footer (RERA number)
- Contact page

---

### 7. **ABOUT YOUR BUSINESS**

```typescript
about: {
  shortIntro: "We help buyers and property owners...",
  longDescription: `Kolhapur Property Deals is your trusted...`,
  foundedYear: "2012",
  propertiesSold: "500+",
  satisfiedClients: "350+",
  areasServed: "10+"
}
```

---

### 8. **WHY CHOOSE US** (Customizable)

```typescript
whyChooseUs: [
  {
    title: "Verified Kolhapur Properties",
    description: "All properties are personally verified...",
    icon: "✓"
  },
  // Add more reasons...
]
```

---

### 9. **WHATSAPP MESSAGES** (Pre-filled)

```typescript
whatsappMessages: {
  general: "Hi, I'm interested in properties in Kolhapur...",
  propertyInquiry: "Hi, I'd like to know more about this property: ",
  siteVisit: "Hi, I'd like to schedule a site visit...",
  callback: "Hi, please call me back..."
}
```

These messages appear when users click WhatsApp buttons.

---

### 10. **SOCIAL MEDIA** (Optional)

```typescript
social: {
  facebook: "https://facebook.com/yourpage",
  instagram: "https://instagram.com/yourpage",
  twitter: "",
  linkedin: "",
  youtube: ""
}
```

Leave empty (`""`) if you don't have that social media account.

---

### 11. **SEO SETTINGS**

```typescript
seo: {
  title: "Kolhapur Property Deals - Trusted Real Estate...",
  description: "Find verified flats, houses, villas...",
  keywords: "Kolhapur properties, flats in Kolhapur...",
  author: "Kolhapur Property Deals"
}
```

**Improves Google search rankings!**

---

### 12. **GOOGLE SHEETS**

```typescript
googleSheets: {
  sheetId: "1VevrSbXngeU4bciCW7nP8cI2lUSXknwefwXUsFDHI9E",
  propertiesGid: "0",
  locationsGid: "1"
}
```

**Already configured with your sheet!** No need to change.

---

## 🔄 Where Your Config Appears

When you update `src/config.ts`, changes appear in:

| Config Field | Where It Appears |
|--------------|------------------|
| `businessName` | Header, Footer, All Pages |
| `tagline` | Header, Hero Section, Meta Tags |
| `phone` | Header, Footer, Contact Page, Floating Button |
| `whatsapp` | All WhatsApp Buttons, Floating Button, Contact Page |
| `email` | Footer, Contact Page |
| `address.full` | Footer, Contact Page |
| `mapEmbedUrl` | Contact Page Map |
| `workingHours` | Contact Page |
| `broker.name` | About Page, Footer |
| `broker.reraNumber` | About Page, Footer |
| `broker.experience` | About Page, Homepage |
| `whyChooseUs` | Homepage "Why Choose Us" Section |
| `whatsappMessages` | All WhatsApp Buttons (pre-filled) |
| `social` | Footer (if filled) |
| `seo.*` | Browser Tab Title, Search Engine Results |

---

## ✅ Step-by-Step Example Update

Let's say you want to change your phone number:

### Before:
```typescript
phone: "+91 98765 43210",
whatsapp: "919876543210",
```

### After (Your New Number):
```typescript
phone: "+91 99887 76655",          // Update this
whatsapp: "919988776655",          // Update this (91 + your 10-digit number)
phoneDisplay: "+91 99887 76655",   // Update this
whatsappDisplay: "+91 99887 76655", // Update this
```

### Save the file → Website automatically updates! 🎉

---

## 🧪 Testing Your Changes

After updating config, check these pages:

### ✓ Homepage
- Floating WhatsApp & Phone buttons (bottom-right)
- CTA buttons in hero section
- "Why Choose Us" section

### ✓ About Us
- Broker name
- Experience years
- RERA number

### ✓ Contact Us
- Phone number (clickable)
- WhatsApp button
- Email address
- Office address
- Google Maps embed
- Working hours

### ✓ Footer (All Pages)
- Business name
- Phone & Email
- Address
- Copyright with current year

### ✓ Property Modal
- Call Now button
- WhatsApp button with property name
- Schedule Visit button

---

## 🚫 Common Mistakes

### ❌ WhatsApp Number Format
**Wrong:** `whatsapp: "+91 98765 43210"` (has spaces and +)  
**Right:** `whatsapp: "919876543210"` (clean number)

### ❌ Missing Quotes
**Wrong:** `phone: +91 98765 43210` (no quotes)  
**Right:** `phone: "+91 98765 43210"` (with quotes)

### ❌ Breaking Commas
Each line should end with a comma except the last one in each block.

---

## 📱 How to Find Your WhatsApp Number

Your WhatsApp number is: **Country Code + Your 10-digit Mobile Number**

Example:
- Your mobile: `98765 43210`
- Country code for India: `91`
- **WhatsApp number:** `919876543210`

Use this format in the config: `whatsapp: "919876543210"`

---

## 🎨 NO OTHER FILES TO EDIT!

You do **NOT** need to edit:
- ❌ `src/App.tsx`
- ❌ `src/data/properties.ts`
- ❌ `index.html`
- ❌ Any other file

**ONLY EDIT:** `src/config.ts` ✅

---

## 🛠️ Need Help?

If you make a mistake and the website breaks:

1. **Check the Browser Console** (F12 key → Console tab)
2. Look for red error messages
3. Common issue: Missing comma or quote
4. Compare your config with the original format

---

## 💾 Backup Your Changes

Before making big changes:
1. Copy your entire `src/config.ts` file
2. Save it somewhere safe
3. If something breaks, you can restore it

---

## 🎉 You're All Set!

Open `src/config.ts` and start customizing your website!

**Remember:** ONE file to rule them all! 👑
