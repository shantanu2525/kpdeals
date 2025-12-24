# 🎯 Config File - Complete Guide

## ✅ Config File Created!

Your business configuration file is located at:
**`src/config.ts`**

## 📝 What You Can Change

Open `src/config.ts` and update these values:

### 1. **Contact Information** ⚠️ MOST IMPORTANT
```typescript
contact: {
  // Phone number with country code
  phone: "+91 98765 43210",          // ← UPDATE THIS
  phoneDisplay: "+91 98765 43210",   // ← UPDATE THIS
  
  // WhatsApp number (NO SPACES, NO +)
  whatsapp: "919876543210",          // ← UPDATE THIS (format: 91XXXXXXXXXX)
  whatsappDisplay: "+91 98765 43210", // ← UPDATE THIS
  
  // Email
  email: "contact@kolhapurpropertydeals.com", // ← UPDATE THIS
  
  // Address
  address: {
    street: "Shop No. 12, Mahadwar Road",  // ← UPDATE THIS
    area: "Near RTO Office",                // ← UPDATE THIS
    city: "Kolhapur",
    state: "Maharashtra",
    pincode: "416012",                      // ← UPDATE THIS
    full: "Shop No. 12, Mahadwar Road, Near RTO Office, Kolhapur, Maharashtra - 416012" // ← UPDATE THIS
  },
  
  // Google Maps
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=...",  // ← UPDATE THIS
  mapLink: "https://goo.gl/maps/YourMapLink",               // ← UPDATE THIS
  
  // Working Hours
  workingHours: {
    weekdays: "Monday - Saturday: 9:00 AM - 8:00 PM",  // ← UPDATE THIS
    sunday: "Sunday: 10:00 AM - 6:00 PM"                // ← UPDATE THIS
  }
}
```

### 2. **Business Identity**
```typescript
businessName: "Kolhapur Property Deals",  // ← UPDATE THIS
tagline: "Trusted Property Deals in Kolhapur",  // ← UPDATE THIS
logo: "🏘️",  // ← Can use emoji or image URL
```

### 3. **Broker Details**
```typescript
broker: {
  name: "Rajesh Kumar Patil",        // ← UPDATE THIS
  title: "Licensed Real Estate Broker",
  experience: "12+ years",           // ← UPDATE THIS
  reraNumber: "A52000012345",        // ← UPDATE YOUR RERA NUMBER
  reraLink: "https://maharera.mahaonline.gov.in/",
  specialization: "Kolhapur Residential Properties"
}
```

### 4. **About Business**
```typescript
about: {
  shortIntro: "We help buyers and property owners connect...",  // ← UPDATE THIS
  longDescription: `Kolhapur Property Deals is...`,              // ← UPDATE THIS
  foundedYear: "2012",                                           // ← UPDATE THIS
  propertiesSold: "500+",                                        // ← UPDATE THIS
  satisfiedClients: "350+",                                      // ← UPDATE THIS
  areasServed: "10+"                                             // ← UPDATE THIS
}
```

### 5. **Social Media** (Optional)
```typescript
social: {
  facebook: "https://facebook.com/yourpage",   // ← ADD YOUR URLs
  instagram: "https://instagram.com/yourpage", // ← ADD YOUR URLs
  twitter: "",
  linkedin: "",
  youtube: ""
}
```

### 6. **Google Maps Integration**

**To get your Google Maps embed URL:**
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your office location
3. Click **Share** button
4. Click **Embed a map**
5. Copy the `src="..."` URL from the iframe code
6. Paste it in `mapEmbedUrl`

### 7. **WhatsApp Pre-filled Messages**
```typescript
whatsappMessages: {
  general: "Hi, I'm interested in properties in Kolhapur. Please share details.",
  propertyInquiry: "Hi, I'd like to know more about this property: ",
  siteVisit: "Hi, I'd like to schedule a site visit for this property: ",
  callback: "Hi, please call me back regarding Kolhapur properties."
}
```

## 🚀 How The Config File Works

Once you update `src/config.ts`, the changes will automatically appear throughout the website:

✅ Header - Shows business name and tagline  
✅ Footer - Shows all contact info  
✅ Contact page - Phone, email, address, maps  
✅ Floating buttons - WhatsApp and phone links  
✅ Property modals - Contact buttons with pre-filled messages  
✅ All CTA buttons - Uses your WhatsApp number  
✅ About page - Broker details and RERA number  

## ⚡ Testing Your Changes

After updating the config:

1. Save the file (`src/config.ts`)
2. The website will automatically reload (if using `npm run dev`)
3. Check these pages:
   - **Home** - Check floating buttons work
   - **Contact** - Verify phone, WhatsApp, email, address
   - **About** - Verify broker details and RERA number
   - **Properties** - Click a property and test contact buttons
   - **Footer** - Verify all links

## 📱 Important Notes

### WhatsApp Number Format:
- ✅ **Correct:** `"919876543210"` (Country code + number, no spaces)
- ❌ **Wrong:** `"+91 98765 43210"` or `"98765 43210"`
- The `whatsappDisplay` field is for showing the number nicely on the website

### Phone Number Format:
- Can include spaces and country code: `"+91 98765 43210"`
- Used in `tel:` links (spaces are automatically removed)

### Google Maps:
- If you don't have a map yet, the default shows Kolhapur city
- You can get your exact location map embed code from Google Maps

## 🔄 Google Sheets Integration

The Google Sheet ID is also in the config:

```typescript
googleSheets: {
  sheetId: "1VevrSbXngeU4bciCW7nP8cI2lUSXknwefwXUsFDHI9E",
  propertiesGid: "0",
  locationsGid: "1"
}
```

This is already set to your sheet!

## 🎨 No Code Changes Needed!

You **DO NOT** need to edit any other files!  
Just update `src/config.ts` and everything will work automatically.

## 📞 Example Configuration

Here's a complete example with realistic data:

```typescript
export const BUSINESS_CONFIG = {
  businessName: "Shri Ganesh Properties",
  tagline: "Your Trusted Partner in Kolhapur Real Estate",
  
  contact: {
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    whatsapp: "919876543210",
    whatsappDisplay: "+91 98765 43210",
    email: "info@shriganeshproperties.com",
    address: {
      street: "Office No. 5, Rajaram Plaza",
      area: "Opposite SBI, Mahadwar Road",
      city: "Kolhapur",
      state: "Maharashtra",
      pincode: "416012",
      full: "Office No. 5, Rajaram Plaza, Opposite SBI, Mahadwar Road, Kolhapur - 416012"
    },
    // ... rest of config
  },
  
  broker: {
    name: "Suresh Patil",
    experience: "15+ years",
    reraNumber: "A52000012345",
    // ...
  }
};
```

---

**That's it! Update the config file and your website is ready! 🎉**
