import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { useSheetData, SheetProperty, SheetLocation } from './hooks/useSheetData';
import { testimonials, services, brokerInfo } from './data/properties';
import { BUSINESS_CONFIG, getWhatsAppLink, getPhoneLink } from './config';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7 }
  }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5 }
  }
};

// Animated section wrapper with intersection observer
const AnimatedSection = ({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { 
            duration: 0.8, 
            ease: [0.22, 1, 0.36, 1],
            delay: delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Loading Skeleton Component
const PropertyCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-200" />
    <div className="p-4">
      <div className="h-4 bg-gray-200 rounded mb-2 w-3/4" />
      <div className="h-6 bg-gray-200 rounded mb-3 w-1/2" />
      <div className="flex gap-2">
        <div className="h-6 bg-gray-200 rounded w-16" />
        <div className="h-6 bg-gray-200 rounded w-20" />
        <div className="h-6 bg-gray-200 rounded w-24" />
      </div>
    </div>
  </div>
);

const LocationCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-200 animate-pulse">
    <div className="flex items-start justify-between mb-3">
      <div className="h-6 bg-gray-200 rounded w-32" />
      <div className="h-6 bg-gray-200 rounded w-20" />
    </div>
    <div className="h-4 bg-gray-200 rounded mb-2 w-full" />
    <div className="h-4 bg-gray-200 rounded mb-4 w-3/4" />
    <div className="bg-gray-100 p-3 rounded-lg">
      <div className="h-3 bg-gray-200 rounded mb-2 w-24" />
      <div className="h-4 bg-gray-200 rounded w-40" />
    </div>
  </div>
);

// Icons as components
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

type Page = 'home' | 'about' | 'properties' | 'locations' | 'services' | 'testimonials' | 'contact';

// Data Status Banner Component
const DataStatusBanner = ({ 
  isUsingGoogleSheets, 
  isLoading, 
  error, 
  lastUpdated,
  onRefresh 
}: { 
  isUsingGoogleSheets: boolean; 
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  onRefresh: () => void;
}) => {
  if (!isUsingGoogleSheets && !error) return null;
  
  return (
    <motion.div 
      className={`fixed top-16 left-0 right-0 z-40 text-center py-2 px-4 text-sm ${
        error ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
      }`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <motion.div 
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span>Syncing with Google Sheets...</span>
          </>
        ) : error ? (
          <>
            <span>⚠️ {error}</span>
            <button onClick={onRefresh} className="underline ml-2">Retry</button>
          </>
        ) : (
          <>
            <span>📊 Live data from Google Sheets</span>
            {lastUpdated && (
              <span className="opacity-75">• Last updated: {lastUpdated.toLocaleTimeString()}</span>
            )}
            <motion.button 
              onClick={onRefresh} 
              className="ml-2 p-1 hover:bg-white/20 rounded"
              whileHover={{ rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              disabled={isLoading}
            >
              <RefreshIcon />
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  );
};

// Header Component with scroll animation
const Header = ({ currentPage, setCurrentPage }: { currentPage: Page; setCurrentPage: (page: Page) => void }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: Page; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'properties', label: 'Properties' },
    { id: 'locations', label: 'Locations' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white shadow-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            className="flex items-center cursor-pointer" 
            onClick={() => setCurrentPage('home')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div 
              className="bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold text-xl px-3 py-2 rounded-lg"
              whileHover={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
            >
              KPD
            </motion.div>
            <div className="ml-3 hidden sm:block">
              <h1 className="text-lg font-bold text-gray-800">{BUSINESS_CONFIG.businessName}</h1>
              <p className="text-xs text-gray-500">{BUSINESS_CONFIG.tagline}</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`text-sm font-medium relative ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600"
                    layoutId="activeNav"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <CloseIcon />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MenuIcon />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              className="lg:hidden pb-4 overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-3 px-4 text-sm font-medium rounded-lg mb-1 ${
                    currentPage === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

// Floating Contact Buttons with animations
const FloatingButtons = () => (
  <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
    <motion.a
      href={getWhatsAppLink(BUSINESS_CONFIG.whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-green-500 text-white p-4 rounded-full shadow-lg"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ 
        scale: 1.15, 
        boxShadow: "0 0 25px rgba(34, 197, 94, 0.6)",
        rotate: [0, -10, 10, 0]
      }}
      whileTap={{ scale: 0.9 }}
    >
      <WhatsAppIcon />
    </motion.a>
    <motion.a
      href={getPhoneLink()}
      className="bg-blue-600 text-white p-4 rounded-full shadow-lg"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
      whileHover={{ 
        scale: 1.15, 
        boxShadow: "0 0 25px rgba(59, 130, 246, 0.6)",
        rotate: [0, -10, 10, 0]
      }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
      >
        <PhoneIcon />
      </motion.div>
    </motion.a>
  </div>
);

// Property Card Component with animations
const PropertyCard = ({ property, onClick, index }: { property: SheetProperty; onClick: () => void; index: number }) => (
  <motion.div
    className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer property-card"
    onClick={onClick}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -10 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="relative image-zoom">
      <motion.img
        src={property.images[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'}
        alt={property.title}
        className="w-full h-48 object-cover"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.6 }}
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop';
        }}
      />
      <motion.div 
        className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
          property.status === 'Sold' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}
        initial={{ x: -20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {property.status}
      </motion.div>
      <motion.div 
        className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold text-gray-700"
        initial={{ x: 20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {property.type}
      </motion.div>
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{property.title}</h3>
      <motion.p 
        className="text-2xl font-bold text-blue-600 mb-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {property.price}
      </motion.p>
      <div className="flex flex-wrap gap-2 text-sm text-gray-600">
        {property.bedrooms > 0 && (
          <span className="bg-gray-100 px-2 py-1 rounded">{property.bedrooms} BHK</span>
        )}
        <span className="bg-gray-100 px-2 py-1 rounded">{property.area}</span>
        <span className="bg-gray-100 px-2 py-1 rounded">📍 {property.location}</span>
      </div>
    </div>
  </motion.div>
);

// Property Detail Modal with animations
const PropertyModal = ({ property, onClose }: { property: SheetProperty; onClose: () => void }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <motion.div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={property.images[currentImage] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'}
              alt={property.title}
              className="w-full h-64 sm:h-80 object-cover"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop';
              }}
            />
          </AnimatePresence>
          
          <motion.button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <CloseIcon />
          </motion.button>

          {property.images.length > 1 && (
            <>
              <motion.button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white"
                whileHover={{ scale: 1.1, x: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeftIcon />
              </motion.button>
              <motion.button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white"
                whileHover={{ scale: 1.1, x: 3 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRightIcon />
              </motion.button>
            </>
          )}

          {property.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {property.images.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-3 h-3 rounded-full ${
                    currentImage === idx ? 'bg-white' : 'bg-white/50'
                  }`}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.8 }}
                  animate={{ scale: currentImage === idx ? 1.2 : 1 }}
                />
              ))}
            </div>
          )}
        </div>

        <motion.div 
          className="p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              property.status === 'Sold' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {property.status}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
              {property.type}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">{property.title}</h2>
          <p className="text-3xl font-bold text-blue-600 mb-6">{property.price}</p>

          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {property.bedrooms > 0 && (
              <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
                <p className="text-sm text-gray-500">Bedrooms</p>
                <p className="font-semibold">{property.bedrooms} BHK</p>
              </motion.div>
            )}
            {property.bathrooms > 0 && (
              <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
                <p className="text-sm text-gray-500">Bathrooms</p>
                <p className="font-semibold">{property.bathrooms}</p>
              </motion.div>
            )}
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Area</p>
              <p className="font-semibold">{property.area}</p>
            </motion.div>
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Floor</p>
              <p className="font-semibold">{property.floor}</p>
            </motion.div>
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Parking</p>
              <p className="font-semibold">{property.parking}</p>
            </motion.div>
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Furnishing</p>
              <p className="font-semibold">{property.furnishing}</p>
            </motion.div>
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Property Age</p>
              <p className="font-semibold">{property.age}</p>
            </motion.div>
            <motion.div className="bg-gray-50 p-3 rounded-lg" variants={fadeInUp}>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-semibold">{property.location}, Kolhapur</p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-lg mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.a
              href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold text-center flex items-center justify-center gap-2"
              whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              <PhoneIcon /> Call Now
            </motion.a>
            <motion.a
              href={`https://wa.me/${brokerInfo.whatsapp}?text=Hi, I am interested in: ${property.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white py-3 px-6 rounded-lg font-semibold text-center flex items-center justify-center gap-2"
              whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              <WhatsAppIcon /> WhatsApp
            </motion.a>
            <motion.a
              href={`https://wa.me/${brokerInfo.whatsapp}?text=Hi, I would like to schedule a site visit for: ${property.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold text-center"
              whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(249, 115, 22, 0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              📅 Schedule Visit
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// Home Page with enhanced animations
const HomePage = ({ 
  setCurrentPage, 
  properties, 
  locations,
  isLoading 
}: { 
  setCurrentPage: (page: Page) => void;
  properties: SheetProperty[];
  locations: SheetLocation[];
  isLoading: boolean;
}) => {
  const [selectedProperty, setSelectedProperty] = useState<SheetProperty | null>(null);
  const featuredProperties = properties.filter((p) => p.featured);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div>
      {/* Hero Section with Parallax */}
      <motion.section 
        ref={heroRef}
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20 sm:py-32 overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')] bg-cover bg-center opacity-20"
          style={{ y: heroY }}
        />
        <motion.div 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          style={{ opacity: heroOpacity }}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Trusted Property Deals
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              in Kolhapur
            </motion.span>
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            We help buyers and property owners connect with transparent, verified real estate deals across Kolhapur city.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.a
              href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
              className="bg-white text-blue-800 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 shimmer"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              <PhoneIcon /> Call Now
            </motion.a>
            <motion.a
              href={`https://wa.me/${brokerInfo.whatsapp}?text=Hi, I am looking for property in Kolhapur`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <WhatsAppIcon /> WhatsApp
            </motion.a>
            <motion.button
              onClick={() => setCurrentPage('properties')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              View Properties
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Animated shapes */}
        <motion.div 
          className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full"
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-32 h-32 bg-orange-400/20 rounded-full"
          animate={{ 
            y: [0, 20, 0],
            x: [0, -15, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <motion.h2 
              className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4"
              variants={fadeInUp}
            >
              Featured Properties
            </motion.h2>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              Discover our handpicked properties in prime locations across Kolhapur
            </motion.p>
          </AnimatedSection>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(featuredProperties.length > 0 ? featuredProperties : properties).slice(0, 6).map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onClick={() => setSelectedProperty(property)}
                  index={index}
                />
              ))}
            </div>
          )}
          
          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              onClick={() => setCurrentPage('properties')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              View All Properties →
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Areas Served */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Areas We Serve in Kolhapur</h2>
            <p className="text-gray-600">Comprehensive coverage across all major localities</p>
          </AnimatedSection>
          
          {isLoading ? (
            <div className="flex flex-wrap justify-center gap-3">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-12 w-32 bg-gray-200 rounded-full animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div 
              className="flex flex-wrap justify-center gap-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {locations.map((area, index) => (
                <motion.button
                  key={area.name}
                  onClick={() => setCurrentPage('locations')}
                  className="bg-white border-2 border-blue-200 px-5 py-3 rounded-full text-gray-700 font-medium"
                  variants={scaleIn}
                  whileHover={{ 
                    scale: 1.08, 
                    borderColor: "#3b82f6",
                    backgroundColor: "#eff6ff",
                    boxShadow: "0 5px 20px rgba(59, 130, 246, 0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  custom={index}
                >
                  📍 {area.name}
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-blue-200">Your trusted partner for property deals in Kolhapur</p>
          </AnimatedSection>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: '✓', title: 'Verified Properties', desc: 'All listings are personally verified' },
              { icon: '💎', title: 'Transparent Pricing', desc: 'No hidden costs or surprises' },
              { icon: '🤝', title: 'Trusted Local Broker', desc: '15+ years of experience' },
              { icon: '📋', title: 'Complete Support', desc: 'From site visit to registration' },
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                className="text-center"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <motion.div 
                  className="text-5xl mb-4"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-blue-200">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Find Your Dream Property?</h2>
            <p className="text-xl mb-8 opacity-90">Get in touch with us today for personalized assistance</p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.a
                href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
                className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                <PhoneIcon /> {brokerInfo.phone}
              </motion.a>
              <motion.a
                href={`https://wa.me/${brokerInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(34, 197, 94, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </motion.a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

// About Page with animations
const AboutPage = () => (
  <motion.div 
    className="py-8"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
  >
    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Us
        </motion.h1>
        <motion.p 
          className="text-xl text-blue-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Your Trusted Property Partner in Kolhapur
        </motion.p>
      </div>
    </section>

    {/* Content */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Kolhapur's Trusted Real Estate Broker
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              <strong>{brokerInfo.name}</strong> has been serving the Kolhapur real estate market for over {brokerInfo.experience}. We specialize in connecting property buyers and sellers with transparent, verified deals across all major localities in Kolhapur city.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We work as property middlemen (brokers) and help facilitate smooth property transactions. We do NOT construct houses – we only deal in ready properties including flats, independent houses, villas, and plots.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our deep understanding of the local market, combined with our commitment to transparency and customer satisfaction, has made us one of the most trusted names in Kolhapur's real estate sector.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
              alt="Kolhapur Properties"
              className="rounded-2xl shadow-xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Why Choose Us?</h2>
        </AnimatedSection>
        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: '✓', title: 'Verified Kolhapur Properties', desc: 'Every property is personally inspected and verified before listing' },
            { icon: '💎', title: 'Transparent Pricing & Documentation', desc: 'Clear pricing with no hidden costs. Full documentation support' },
            { icon: '🏆', title: 'Trusted Local Broker', desc: `${brokerInfo.experience} of experience in Kolhapur real estate` },
            { icon: '🤝', title: 'Smooth Deal Closure', desc: 'From site visits to registration, we support you at every step' },
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              className="bg-white p-6 rounded-xl shadow-md"
              variants={fadeInUp}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" }}
            >
              <motion.div 
                className="text-4xl mb-4"
                whileHover={{ scale: 1.2 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Broker Details */}
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 sm:p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Broker Details</h2>
          <motion.div 
            className="grid sm:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { label: 'Broker Name', value: brokerInfo.brokerName },
              { label: 'Experience', value: brokerInfo.experience },
              { label: 'Phone Number', value: brokerInfo.phone },
              { label: 'RERA Number', value: brokerInfo.rera },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                className="bg-white/10 p-4 rounded-lg"
                variants={scaleIn}
                whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
              >
                <p className="text-blue-200 text-sm">{item.label}</p>
                <p className="text-xl font-semibold">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div 
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <motion.a
              href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
              className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <PhoneIcon /> Call Now
            </motion.a>
            <motion.a
              href={`https://wa.me/${brokerInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <WhatsAppIcon /> WhatsApp
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </motion.div>
);

// Properties Page with animations
const PropertiesPage = ({ 
  properties, 
  isLoading 
}: { 
  properties: SheetProperty[];
  isLoading: boolean;
}) => {
  const [selectedProperty, setSelectedProperty] = useState<SheetProperty | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredProperties = properties.filter((p) => {
    const typeMatch = filter === 'all' || p.type === filter;
    const statusMatch = statusFilter === 'all' || p.status === statusFilter;
    return typeMatch && statusMatch;
  });

  return (
    <motion.div 
      className="py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl sm:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Property Listings
          </motion.h1>
          <motion.p 
            className="text-xl text-blue-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Flats, Houses, Villas & Plots for Sale in Kolhapur
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <motion.section 
        className="py-8 bg-gray-50 border-b"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="all">All Types</option>
                <option value="Flat">Flat</option>
                <option value="Independent House">Independent House</option>
                <option value="Villa">Villa</option>
                <option value="Plot">Plot</option>
              </select>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="all">All Status</option>
                <option value="For Sale">For Sale</option>
                <option value="Sold">Sold</option>
              </select>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Property Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p 
            className="text-gray-600 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Showing {filteredProperties.length} properties
          </motion.p>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div 
                key={filter + statusFilter}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {filteredProperties.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onClick={() => setSelectedProperty(property)}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
          
          {!isLoading && filteredProperties.length === 0 && (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p className="text-gray-500 text-lg">No properties found matching your criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Locations Page with animations
const LocationsPage = ({ 
  locations, 
  isLoading 
}: { 
  locations: SheetLocation[];
  isLoading: boolean;
}) => (
  <motion.div 
    className="py-8"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Areas We Serve
        </motion.h1>
        <motion.p 
          className="text-xl text-blue-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Premium Localities in Kolhapur, Maharashtra
        </motion.p>
      </div>
    </section>

    {/* Areas Grid */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <LocationCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {locations.map((area, idx) => (
              <motion.div 
                key={idx} 
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600"
                variants={fadeInUp}
                whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <motion.h3 
                    className="text-xl font-bold text-gray-800"
                    whileHover={{ x: 5 }}
                  >
                    📍 {area.name}
                  </motion.h3>
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">
                    {area.highlight}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-500">Property Types Available</p>
                  <p className="font-medium text-gray-800">{area.propertyTypes}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>

    {/* CTA */}
    <section className="py-12 bg-blue-800 text-white">
      <AnimatedSection className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Looking for Property in a Specific Area?</h2>
        <p className="mb-6 text-blue-200">Contact us to get customized property recommendations</p>
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
            className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <PhoneIcon /> Call Now
          </motion.a>
          <motion.a
            href={`https://wa.me/${brokerInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsAppIcon /> WhatsApp
          </motion.a>
        </motion.div>
      </AnimatedSection>
    </section>
  </motion.div>
);

// Services Page with animations
const ServicesPage = () => (
  <motion.div 
    className="py-8"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Our Services
        </motion.h1>
        <motion.p 
          className="text-xl text-blue-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Complete Real Estate Solutions in Kolhapur
        </motion.p>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              className="bg-white rounded-xl shadow-lg p-8 text-center"
              variants={scaleIn}
              whileHover={{ y: -10, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)" }}
            >
              <motion.div 
                className="text-5xl mb-4"
                whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Process */}
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Our Process</h2>
        </AnimatedSection>
        <motion.div 
          className="grid md:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { step: '1', title: 'Share Requirements', desc: 'Tell us your budget, location & preferences' },
            { step: '2', title: 'Get Recommendations', desc: 'Receive curated property suggestions' },
            { step: '3', title: 'Site Visits', desc: 'Visit shortlisted properties with our team' },
            { step: '4', title: 'Close the Deal', desc: 'Complete documentation & registration' },
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              className="text-center"
              variants={fadeInUp}
            >
              <motion.div 
                className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                whileHover={{ scale: 1.15, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {item.step}
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
      <AnimatedSection className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Need Our Services?</h2>
        <p className="text-xl mb-8 opacity-90">Get in touch for personalized assistance</p>
        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
            className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <PhoneIcon /> Call Now
          </motion.a>
          <motion.a
            href={`https://wa.me/${brokerInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsAppIcon /> WhatsApp
          </motion.a>
        </motion.div>
      </AnimatedSection>
    </section>
  </motion.div>
);

// Testimonials Page with animations
const TestimonialsPage = () => (
  <motion.div 
    className="py-8"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Client Testimonials
        </motion.h1>
        <motion.p 
          className="text-xl text-blue-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          What Our Happy Customers Say
        </motion.p>
      </div>
    </section>

    {/* Testimonials Grid */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={testimonial.id} 
              className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-600"
              variants={fadeInUp}
              whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.12)" }}
              custom={idx}
            >
              <motion.div 
                className="flex text-yellow-400 mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span 
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 + i * 0.05 }}
                  >
                    ⭐
                  </motion.span>
                ))}
              </motion.div>
              <p className="text-gray-600 italic mb-6">"{testimonial.review}"</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">📍 {testimonial.area}, Kolhapur</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-12 bg-gray-50">
      <AnimatedSection className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Join Our Happy Customers</h2>
        <p className="text-gray-600 mb-6">Start your property search with us today</p>
        <motion.a
          href={`https://wa.me/${brokerInfo.whatsapp}?text=Hi, I am interested in buying property in Kolhapur`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <WhatsAppIcon /> Start Your Search
        </motion.a>
      </AnimatedSection>
    </section>
  </motion.div>
);

// Contact Page with animations
const ContactPage = () => (
  <motion.div 
    className="py-8"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Hero */}
    <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Contact Us
        </motion.h1>
        <motion.p 
          className="text-xl text-blue-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Get in Touch for Property Enquiries
        </motion.p>
      </div>
    </section>

    {/* Contact Info */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Reach Out to Us</h2>
            
            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { 
                  href: `tel:${brokerInfo.phone.replace(/\s/g, '')}`,
                  bgColor: 'bg-blue-50 hover:bg-blue-100',
                  iconBg: 'bg-blue-600',
                  icon: <PhoneIcon />,
                  label: 'Phone (Click to Call)',
                  value: brokerInfo.phone
                },
                { 
                  href: `https://wa.me/${brokerInfo.whatsapp}`,
                  bgColor: 'bg-green-50 hover:bg-green-100',
                  iconBg: 'bg-green-500',
                  icon: <WhatsAppIcon />,
                  label: 'WhatsApp',
                  value: 'Chat with Us',
                  external: true
                },
                { 
                  href: `mailto:${brokerInfo.email}`,
                  bgColor: 'bg-gray-50 hover:bg-gray-100',
                  iconBg: 'bg-gray-600',
                  icon: <span className="text-lg">✉️</span>,
                  label: 'Email',
                  value: brokerInfo.email
                },
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={`flex items-center gap-4 ${item.bgColor} p-4 rounded-xl transition-all`}
                  variants={fadeInUp}
                  whileHover={{ x: 10, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className={`${item.iconBg} text-white p-3 rounded-full`}
                    whileHover={{ rotate: 15 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="text-lg font-semibold text-gray-800">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <motion.div 
                className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl"
                variants={fadeInUp}
              >
                <div className="bg-red-500 text-white p-3 rounded-full">
                  <span className="text-lg">📍</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Office Address</p>
                  <p className="text-lg font-semibold text-gray-800">{brokerInfo.address}</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl"
                variants={fadeInUp}
              >
                <div className="bg-orange-500 text-white p-3 rounded-full">
                  <span className="text-lg">🕐</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Business Hours</p>
                  <p className="text-lg font-semibold text-gray-800">{brokerInfo.workingHours}</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Location</h2>
            <motion.div 
              className="bg-gray-200 rounded-xl overflow-hidden h-80 lg:h-full min-h-[400px]"
              whileHover={{ scale: 1.01 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122282.67569408556!2d74.16619307692716!3d16.705020093648996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000cdec07a29%3A0xece8ea642952e42f!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kolhapur Location Map"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Quick Contact CTA */}
    <section className="py-12 bg-blue-800 text-white">
      <AnimatedSection className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Have Questions? We're Here to Help!</h2>
        <p className="mb-6 text-blue-200">Reach out to us for any property-related queries</p>
        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
            className="bg-white text-blue-800 px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <PhoneIcon /> Call Now
          </motion.a>
          <motion.a
            href={`https://wa.me/${brokerInfo.whatsapp}?text=Hi, I have a query regarding properties in Kolhapur`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsAppIcon /> WhatsApp Us
          </motion.a>
        </motion.div>
      </AnimatedSection>
    </section>
  </motion.div>
);

// Footer Component with animations
const Footer = ({ setCurrentPage }: { setCurrentPage: (page: Page) => void }) => (
  <footer className="bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Brand */}
        <div>
          <motion.div 
            className="flex items-center mb-4"
            whileHover={{ x: 5 }}
          >
            <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold text-xl px-3 py-2 rounded-lg">
              KPD
            </div>
            <span className="ml-3 text-xl font-bold">{brokerInfo.name}</span>
          </motion.div>
          <p className="text-gray-400 mb-4">
            Your trusted partner for property deals in Kolhapur, Maharashtra.
          </p>
          <div className="flex gap-3">
            <motion.a
              href={`tel:${brokerInfo.phone.replace(/\s/g, '')}`}
              className="bg-blue-600 p-2 rounded-full"
              whileHover={{ scale: 1.15, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <PhoneIcon />
            </motion.a>
            <motion.a
              href={`https://wa.me/${brokerInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 p-2 rounded-full"
              whileHover={{ scale: 1.15, rotate: -15 }}
              whileTap={{ scale: 0.9 }}
            >
              <WhatsAppIcon />
            </motion.a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'properties', label: 'Properties' },
              { id: 'services', label: 'Services' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <li key={item.id}>
                <motion.button
                  onClick={() => setCurrentPage(item.id as Page)}
                  className="text-gray-400 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  {item.label}
                </motion.button>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Areas We Serve</h3>
          <ul className="space-y-2 text-gray-400">
            {['Tarabai Park', 'Rajarampuri', 'Shahupuri', 'Nagala Park', 'Ruikar Colony'].map((area) => (
              <motion.li key={area} whileHover={{ x: 5 }}>{area}</motion.li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2">
              <PhoneIcon /> {brokerInfo.phone}
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span> {brokerInfo.email}
            </li>
            <li className="flex items-start gap-2">
              <span>📍</span> {brokerInfo.address}
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Disclaimer & Copyright */}
      <motion.div 
        className="border-t border-gray-800 mt-8 pt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm text-gray-500 text-center mb-4">
          <strong>Disclaimer:</strong> Prices subject to change. Images shown are for representation only. 
          Please verify all property details before making any decisions.
        </p>
        <p className="text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} {brokerInfo.name}. All rights reserved. | RERA: {brokerInfo.rera}
        </p>
      </motion.div>
    </div>
  </footer>
);

// Main App Component
export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { properties, locations, isLoading, error, isUsingGoogleSheets, refetch, lastUpdated } = useSheetData();

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={handlePageChange} properties={properties} locations={locations} isLoading={isLoading} />;
      case 'about':
        return <AboutPage />;
      case 'properties':
        return <PropertiesPage properties={properties} isLoading={isLoading} />;
      case 'locations':
        return <LocationsPage locations={locations} isLoading={isLoading} />;
      case 'services':
        return <ServicesPage />;
      case 'testimonials':
        return <TestimonialsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={handlePageChange} properties={properties} locations={locations} isLoading={isLoading} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-[Poppins]">
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
      <DataStatusBanner 
        isUsingGoogleSheets={isUsingGoogleSheets} 
        isLoading={isLoading}
        error={error}
        lastUpdated={lastUpdated}
        onRefresh={refetch}
      />
      <main className={`pt-16 sm:pt-20 ${isUsingGoogleSheets || error ? 'mt-8' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer setCurrentPage={handlePageChange} />
      <FloatingButtons />
    </div>
  );
}
