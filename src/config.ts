// ============================================
// BUSINESS CONFIGURATION FILE
// ============================================
// Update this file to change business information
// No need to edit other files!
// ============================================

export const BUSINESS_CONFIG = {
  // === BUSINESS IDENTITY ===
  businessName: "Kolhapur Property Deals",
  tagline: "Trusted Property Deals in Kolhapur",
  logo: "🏘️", // You can replace with image URL or keep emoji
  
  // === CONTACT INFORMATION ===
  contact: {
    // Primary phone number (click to call)
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210", // How phone displays on website
    
    // WhatsApp number (with country code, no spaces or special chars)
    whatsapp: "919876543210", // Format: Country code + number (no + or spaces)
    whatsappDisplay: "+91 98765 43210", // How WhatsApp displays on website
    
    // Email
    email: "contact@kolhapurpropertydeals.com",
    
    // Office Address
    address: {
      street: "Shop No. 12, Mahadwar Road",
      area: "Near RTO Office",
      city: "Kolhapur",
      state: "Maharashtra",
      pincode: "416012",
      // Full address (used in footer and contact page)
      full: "Shop No. 12, Mahadwar Road, Near RTO Office, Kolhapur, Maharashtra - 416012"
    },
    
    // Google Maps
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.234567890123!2d74.23456789012345!3d16.69876543210987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQxJzU1LjYiTiA3NMKwMTQnMDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin",
    mapLink: "https://goo.gl/maps/YourMapLink",
    
    // Working Hours
    workingHours: {
      weekdays: "Monday - Saturday: 9:00 AM - 8:00 PM",
      sunday: "Sunday: 10:00 AM - 6:00 PM",
      // Alternative detailed format:
      detailed: {
        monday: "9:00 AM - 8:00 PM",
        tuesday: "9:00 AM - 8:00 PM",
        wednesday: "9:00 AM - 8:00 PM",
        thursday: "9:00 AM - 8:00 PM",
        friday: "9:00 AM - 8:00 PM",
        saturday: "9:00 AM - 8:00 PM",
        sunday: "10:00 AM - 6:00 PM"
      }
    }
  },
  
  // === BROKER DETAILS ===
  broker: {
    name: "Rajesh Kumar Patil",
    title: "Licensed Real Estate Broker",
    experience: "12+ years",
    reraNumber: "A52000012345", // Update with actual RERA number
    reraLink: "https://maharera.mahaonline.gov.in/",
    specialization: "Kolhapur Residential Properties"
  },
  
  // === ABOUT BUSINESS ===
  about: {
    shortIntro: "We help buyers and property owners connect with transparent, verified real estate deals across Kolhapur city.",
    
    longDescription: `Kolhapur Property Deals is your trusted partner in navigating the Kolhapur real estate market. With over 12 years of experience in property dealing, we specialize in connecting buyers with verified properties across prime locations in Kolhapur.
    
Our deep understanding of local market trends, property values, and legal processes ensures that you get the best deals with complete transparency. We handle everything from property search to final documentation, making your property buying journey smooth and hassle-free.`,
    
    foundedYear: "2012",
    propertiesSold: "500+",
    satisfiedClients: "350+",
    areasServed: "10+"
  },
  
  // === WHY CHOOSE US ===
  whyChooseUs: [
    {
      title: "Verified Kolhapur Properties",
      description: "All properties are personally verified for legal clarity and authenticity",
      icon: "✓"
    },
    {
      title: "Transparent Pricing",
      description: "No hidden charges. Clear documentation and pricing at every step",
      icon: "₹"
    },
    {
      title: "Local Market Expert",
      description: "12+ years of experience in Kolhapur real estate market",
      icon: "🏆"
    },
    {
      title: "Smooth Deal Closure",
      description: "End-to-end assistance from site visit to registration",
      icon: "🤝"
    }
  ],
  
  // === SOCIAL MEDIA ===
  social: {
    facebook: "", // Add your Facebook page URL
    instagram: "", // Add your Instagram URL
    twitter: "", // Add your Twitter URL
    linkedin: "", // Add your LinkedIn URL
    youtube: "" // Add your YouTube channel URL
  },
  
  // === SEO & META ===
  seo: {
    title: "Kolhapur Property Deals - Trusted Real Estate Broker in Kolhapur",
    description: "Find verified flats, houses, villas, and plots for sale in Kolhapur. Expert property dealing services with transparent pricing and smooth documentation.",
    keywords: "Kolhapur properties, flats in Kolhapur, real estate Kolhapur, property dealer Kolhapur, houses for sale Kolhapur, Tarabai Park flats, Rajarampuri properties",
    author: "Kolhapur Property Deals"
  },
  
  // === WHATSAPP PRE-FILLED MESSAGES ===
  whatsappMessages: {
    general: "Hi, I'm interested in properties in Kolhapur. Please share details.",
    propertyInquiry: "Hi, I'd like to know more about this property: ", // Property title will be appended
    siteVisit: "Hi, I'd like to schedule a site visit for this property: ",
    callback: "Hi, please call me back regarding Kolhapur properties."
  },
  
  // === GOOGLE SHEETS (from existing config) ===
  googleSheets: {
    sheetId: "1VevrSbXngeU4bciCW7nP8cI2lUSXknwefwXUsFDHI9E",
    propertiesGid: "0", // GID of Properties sheet (usually 0 for first sheet)
    locationsGid: "1" // GID of Locations sheet (1 for second sheet, etc.)
  },
  
  // === LEGAL & DISCLAIMERS ===
  legal: {
    disclaimer: "Prices subject to change. Images shown are for representation only. Property details are subject to verification.",
    copyright: `© ${new Date().getFullYear()} Kolhapur Property Deals. All rights reserved.`,
    termsNote: "All property transactions are subject to legal verification and documentation."
  }
};

// Helper function to get WhatsApp link
export const getWhatsAppLink = (message: string = BUSINESS_CONFIG.whatsappMessages.general) => {
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;
};

// Helper function to get phone link
export const getPhoneLink = () => {
  return `tel:${BUSINESS_CONFIG.contact.phone}`;
};

// Helper function to get email link
export const getEmailLink = (subject: string = "Property Inquiry") => {
  return `mailto:${BUSINESS_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}`;
};
