import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, ChevronLeft, ChevronRight, X } from 'lucide-react';
import galleryData from '../data/gallery';
import SafeImage from './SafeImage';

const categories = ["All", "Campus", "Events", "Sports", "Students", "Activities"];

const Gallery = () => {
  const [activeCat, setActiveCat] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Filter gallery list
  const filteredGallery = galleryData.filter((item) => {
    return activeCat === 'All' || item.category === activeCat;
  });

  // Navigate lightbox
  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev + 1));
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev(e);
      if (e.key === 'ArrowRight') handleNext(e);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery]);

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="absolute top-10 right-10 w-96 h-96 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            VGS Media
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            Our Campus & Activity Gallery
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-2xl text-sm sm:text-base leading-relaxed mt-2">
            Explore glimpses of student achievements, athletic events, science fairs, and daily learning activities at our campus.
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-12 shrink-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCat(cat);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer focus:outline-none ${
                activeCat === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-200/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(idx); }}
                aria-label={`View image of ${item.title} in lightbox`}
              >
                <SafeImage
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackIcon={Image}
                />
                
                {/* Dark Hover Mask overlay */}
                <div className="absolute inset-0 bg-primary-dark/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white" style={{ pointerEvents: 'none' }}>
                  <Image className="w-5 h-5 text-accent mb-2" />
                  <h3 className="font-bold text-sm tracking-wide font-display">{item.title}</h3>
                  <p className="text-[10px] text-slate-300 font-light mt-1 line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Immersive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm cursor-pointer"
            />

            {/* Lightbox Shell */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl flex flex-col items-center justify-center gap-4 z-10 focus:outline-none"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Top Control Header */}
              <div className="absolute top-[-44px] right-0 flex items-center gap-4 text-white z-20">
                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                  {lightboxIndex + 1} of {filteredGallery.length}
                </span>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-1.5 rounded-xl border border-white/10 bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Image View Area */}
              <div className="relative w-full aspect-[4/3] max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black flex items-center justify-center">
                
                {/* Active Image */}
                <SafeImage
                  src={filteredGallery[lightboxIndex].url}
                  alt={filteredGallery[lightboxIndex].title}
                  className="w-full h-full object-contain"
                  fallbackIcon={Image}
                />

                {/* Left Navigation Arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 p-2 rounded-full border border-white/10 bg-black/60 hover:bg-black/80 text-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Navigation Arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 p-2 rounded-full border border-white/10 bg-black/60 hover:bg-black/80 text-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

              </div>

              {/* Caption Overlay */}
              <div className="w-full text-center text-white flex flex-col gap-1 px-4 mt-2">
                <h4 className="font-bold text-base sm:text-lg font-display text-accent tracking-wide">
                  {filteredGallery[lightboxIndex].title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-light leading-relaxed">
                  {filteredGallery[lightboxIndex].description}
                </p>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Gallery;
