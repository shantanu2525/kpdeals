export interface Property {
  id: number;
  title: string;
  type: 'Flat' | 'Independent House' | 'Villa' | 'Plot';
  status: 'For Sale' | 'Sold';
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  floor: string;
  parking: string;
  furnishing: string;
  age: string;
  images: string[];
  description: string;
  featured: boolean;
}

export const properties: Property[] = [
  {
    id: 1,
    title: "2 BHK Flat for Sale in Tarabai Park, Kolhapur",
    type: "Flat",
    status: "For Sale",
    price: "₹45,00,000",
    location: "Tarabai Park",
    bedrooms: 2,
    bathrooms: 2,
    area: "950 sq.ft",
    floor: "3rd of 5 floors",
    parking: "1 Covered Parking",
    furnishing: "Semi-Furnished",
    age: "2 Years",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    description: "Beautifully designed 2 BHK flat in the heart of Tarabai Park. Prime location with easy access to schools, hospitals, and shopping areas. Spacious rooms with ample natural light and ventilation. Society with 24/7 security and power backup.",
    featured: true
  },
  {
    id: 2,
    title: "3 BHK Independent House in Rajarampuri, Kolhapur",
    type: "Independent House",
    status: "For Sale",
    price: "₹85,00,000",
    location: "Rajarampuri",
    bedrooms: 3,
    bathrooms: 3,
    area: "1800 sq.ft",
    floor: "G+1",
    parking: "2 Car Parking",
    furnishing: "Unfurnished",
    age: "5 Years",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop"
    ],
    description: "Spacious independent house in a peaceful locality of Rajarampuri. Ideal for families looking for privacy and space. Large garden area, modular kitchen, and well-ventilated rooms. Close to main road with all amenities nearby.",
    featured: true
  },
  {
    id: 3,
    title: "4 BHK Villa for Sale in Nagala Park, Kolhapur",
    type: "Villa",
    status: "For Sale",
    price: "₹1,25,00,000",
    location: "Nagala Park",
    bedrooms: 4,
    bathrooms: 4,
    area: "2500 sq.ft",
    floor: "G+1",
    parking: "3 Car Parking",
    furnishing: "Fully Furnished",
    age: "3 Years",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
    ],
    description: "Luxurious 4 BHK villa in the premium locality of Nagala Park. Premium fittings, Italian marble flooring, modular kitchen with chimney. Swimming pool access, landscaped garden, and club house. Perfect for those seeking a premium lifestyle.",
    featured: true
  },
  {
    id: 4,
    title: "Residential Plot in Kalamba, Kolhapur",
    type: "Plot",
    status: "For Sale",
    price: "₹35,00,000",
    location: "Kalamba",
    bedrooms: 0,
    bathrooms: 0,
    area: "2000 sq.ft",
    floor: "NA",
    parking: "NA",
    furnishing: "NA",
    age: "NA",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&h=600&fit=crop"
    ],
    description: "Prime residential plot in developing area of Kalamba. Clear title, NA approved, ready for construction. Wide road access, all utilities available. Excellent investment opportunity with good appreciation potential.",
    featured: false
  },
  {
    id: 5,
    title: "1 BHK Flat for Sale in Shahupuri, Kolhapur",
    type: "Flat",
    status: "For Sale",
    price: "₹28,00,000",
    location: "Shahupuri",
    bedrooms: 1,
    bathrooms: 1,
    area: "550 sq.ft",
    floor: "2nd of 4 floors",
    parking: "Two Wheeler Parking",
    furnishing: "Semi-Furnished",
    age: "8 Years",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&h=600&fit=crop"
    ],
    description: "Compact and well-maintained 1 BHK flat in central Shahupuri. Walking distance to railway station and bus stand. Ideal for bachelors, small families, or rental investment. Good rental yield potential.",
    featured: false
  },
  {
    id: 6,
    title: "3 BHK Flat for Sale in Ruikar Colony, Kolhapur",
    type: "Flat",
    status: "For Sale",
    price: "₹62,00,000",
    location: "Ruikar Colony",
    bedrooms: 3,
    bathrooms: 2,
    area: "1350 sq.ft",
    floor: "4th of 7 floors",
    parking: "1 Covered Parking",
    furnishing: "Unfurnished",
    age: "New Construction",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&h=600&fit=crop"
    ],
    description: "Brand new 3 BHK flat in a modern high-rise society in Ruikar Colony. Vastu compliant design, earthquake resistant structure. Amenities include gymnasium, children's play area, and landscaped gardens. Ready for possession.",
    featured: true
  },
  {
    id: 7,
    title: "2 BHK Flat for Sale in Kadamwadi, Kolhapur",
    type: "Flat",
    status: "Sold",
    price: "₹38,00,000",
    location: "Kadamwadi",
    bedrooms: 2,
    bathrooms: 1,
    area: "850 sq.ft",
    floor: "1st of 4 floors",
    parking: "Open Parking",
    furnishing: "Unfurnished",
    age: "6 Years",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop"
    ],
    description: "Well-maintained 2 BHK flat in a quiet neighborhood of Kadamwadi. Suitable for families looking for affordable housing. Near schools and local markets. Good connectivity to city center.",
    featured: false
  },
  {
    id: 8,
    title: "Independent House for Sale in Udyamnagar, Kolhapur",
    type: "Independent House",
    status: "For Sale",
    price: "₹72,00,000",
    location: "Udyamnagar",
    bedrooms: 3,
    bathrooms: 2,
    area: "1500 sq.ft",
    floor: "Ground Floor",
    parking: "2 Wheeler + Car",
    furnishing: "Semi-Furnished",
    age: "10 Years",
    images: [
      "https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop"
    ],
    description: "Charming independent house in the industrial hub of Udyamnagar. Perfect for those working in nearby factories. Spacious backyard, separate servant room. Well-connected to main road.",
    featured: false
  },
  {
    id: 9,
    title: "Residential Plot in Rukmini Nagar, Kolhapur",
    type: "Plot",
    status: "For Sale",
    price: "Contact for Price",
    location: "Rukmini Nagar",
    bedrooms: 0,
    bathrooms: 0,
    area: "3000 sq.ft",
    floor: "NA",
    parking: "NA",
    furnishing: "NA",
    age: "NA",
    images: [
      "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
    ],
    description: "Large corner plot in the developing area of Rukmini Nagar. Excellent for building a dream home or investment. All approvals in place, ready for construction. Growing locality with good future prospects.",
    featured: false
  },
  {
    id: 10,
    title: "2 BHK Flat for Sale near Ichalkaranji Road, Kolhapur",
    type: "Flat",
    status: "For Sale",
    price: "₹42,00,000",
    location: "Ichalkaranji Road Area",
    bedrooms: 2,
    bathrooms: 2,
    area: "1000 sq.ft",
    floor: "5th of 8 floors",
    parking: "1 Covered Parking",
    furnishing: "Unfurnished",
    age: "1 Year",
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560440021-33f9b867899d?w=800&h=600&fit=crop"
    ],
    description: "Modern 2 BHK flat in a newly constructed society near Ichalkaranji Road. Premium location with excellent connectivity. Society amenities include club house, swimming pool, and gym. Limited units available.",
    featured: true
  }
];

export const areas = [
  {
    name: "Tarabai Park",
    description: "One of the most sought-after residential areas in Kolhapur. Known for its tree-lined streets, proximity to Rankala Lake, and premium housing options.",
    propertyTypes: "2-3 BHK Flats, Independent Houses",
    highlight: "Premium Locality"
  },
  {
    name: "Rajarampuri",
    description: "A well-established residential area with excellent connectivity. Popular among families for its peaceful environment and good schools nearby.",
    propertyTypes: "Independent Houses, 2-3 BHK Flats",
    highlight: "Family-Friendly"
  },
  {
    name: "Shahupuri",
    description: "Central commercial and residential hub of Kolhapur. Ideal for those who prefer living close to markets, railway station, and business centers.",
    propertyTypes: "1-2 BHK Flats, Commercial Properties",
    highlight: "Central Location"
  },
  {
    name: "Kadamwadi",
    description: "Emerging residential area with affordable housing options. Good for first-time buyers and those looking for budget-friendly properties.",
    propertyTypes: "1-2 BHK Flats, Plots",
    highlight: "Affordable Housing"
  },
  {
    name: "Ruikar Colony",
    description: "Developing area with modern apartment complexes. Offers a mix of new constructions and good infrastructure development.",
    propertyTypes: "2-3 BHK Flats, New Projects",
    highlight: "Modern Living"
  },
  {
    name: "Udyamnagar",
    description: "Industrial area with residential pockets. Ideal for those working in nearby industries and factories.",
    propertyTypes: "Independent Houses, 1-2 BHK Flats",
    highlight: "Industrial Hub"
  },
  {
    name: "Nagala Park",
    description: "Premium residential area known for luxury villas and high-end apartments. One of the most expensive localities in Kolhapur.",
    propertyTypes: "Villas, Luxury Flats",
    highlight: "Luxury Living"
  },
  {
    name: "Ichalkaranji Road Area",
    description: "Fast-developing corridor with new residential projects. Good investment potential due to upcoming infrastructure.",
    propertyTypes: "2-3 BHK Flats, Plots",
    highlight: "High Growth"
  },
  {
    name: "Rukmini Nagar",
    description: "Peaceful residential locality suitable for families. Offers good value for money with spacious properties.",
    propertyTypes: "Plots, Independent Houses",
    highlight: "Spacious Properties"
  },
  {
    name: "Kalamba",
    description: "Known for the famous Kalamba Lake. Developing area with good plot availability for those looking to build custom homes.",
    propertyTypes: "Plots, Independent Houses",
    highlight: "Investment Zone"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Amit Patil",
    area: "Rajarampuri",
    review: "Very professional and transparent service. Helped us buy a flat in Rajarampuri smoothly. The team was always available for our queries and made the entire process stress-free.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Deshmukh",
    area: "Tarabai Park",
    review: "Excellent service! Found our dream home in Tarabai Park within our budget. The site visits were well-organized and documentation support was outstanding.",
    rating: 5
  },
  {
    id: 3,
    name: "Rajesh Kulkarni",
    area: "Nagala Park",
    review: "Bought a villa through them. Very trustworthy broker with genuine property listings. No hidden costs or surprises. Highly recommended for premium properties.",
    rating: 5
  },
  {
    id: 4,
    name: "Sneha Jadhav",
    area: "Shahupuri",
    review: "As a first-time buyer, I had many doubts. The team patiently explained everything and helped me get a home loan too. Great support throughout!",
    rating: 5
  },
  {
    id: 5,
    name: "Mahesh Chavan",
    area: "Ruikar Colony",
    review: "Sold my old flat and bought a new one through them. Both transactions were handled professionally. Fair pricing and quick deal closure.",
    rating: 4
  },
  {
    id: 6,
    name: "Anita Pawar",
    area: "Kalamba",
    review: "Purchased a plot for investment. They provided all legal verification and documentation support. Completely hassle-free experience.",
    rating: 5
  }
];

export const services = [
  {
    icon: "🏠",
    title: "Property Buying Assistance",
    description: "We help you find the perfect property in Kolhapur that matches your requirements and budget. From shortlisting to final purchase, we guide you at every step."
  },
  {
    icon: "💰",
    title: "Property Selling Assistance",
    description: "Looking to sell your property? We connect you with genuine buyers and help you get the best price for your property with our extensive buyer network."
  },
  {
    icon: "📍",
    title: "Site Visit Coordination",
    description: "We arrange and coordinate property site visits at your convenience. Our team accompanies you to provide detailed information about each property."
  },
  {
    icon: "🤝",
    title: "Price Negotiation Support",
    description: "Our experienced team helps negotiate the best deal for you. We ensure fair pricing and transparent transactions for both buyers and sellers."
  },
  {
    icon: "📋",
    title: "Legal & Documentation Guidance",
    description: "We assist with property verification, documentation, and registration process. Our network of legal experts ensures smooth and secure transactions."
  },
  {
    icon: "🏦",
    title: "Home Loan Assistance",
    description: "Need financing? We help connect you with leading banks and financial institutions for home loan assistance with competitive interest rates."
  }
];

// Broker info is now managed in config.ts
// This export is kept for backward compatibility
import { BUSINESS_CONFIG } from '../config';

export const brokerInfo = {
  name: BUSINESS_CONFIG.businessName,
  brokerName: BUSINESS_CONFIG.broker.name,
  phone: BUSINESS_CONFIG.contact.phoneDisplay,
  whatsapp: BUSINESS_CONFIG.contact.whatsapp,
  email: BUSINESS_CONFIG.contact.email,
  address: BUSINESS_CONFIG.contact.address.full,
  rera: BUSINESS_CONFIG.broker.reraNumber,
  experience: BUSINESS_CONFIG.broker.experience,
  workingHours: BUSINESS_CONFIG.contact.workingHours.weekdays + " | " + BUSINESS_CONFIG.contact.workingHours.sunday
};
