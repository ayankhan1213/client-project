import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, User } from 'lucide-react';
import testimonialsData from '../data/testimonials';
import SafeImage from './SafeImage';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayTimer = useRef(null);

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer.current = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
    }, 4500); // Auto slide every 4.5 seconds
  };

  const stopAutoplay = () => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current);
  };

  useEffect(() => {
    if (!isHovered) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
    return () => stopAutoplay();
  }, [isHovered]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            What Our VGS Family Says
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-xl text-sm leading-relaxed mt-2">
            Read first-hand accounts and feedback from our parents, students, and outstanding global alumni.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative bg-white p-8 sm:p-12 rounded-3xl border border-slate-100/80 shadow-xl shadow-slate-200/40 min-h-[250px] flex flex-col justify-between"
        >
          {/* Decorative Giant Quote Mark */}
          <div className="absolute top-6 right-8 text-slate-100 pointer-events-none">
            <Quote className="w-16 h-16 transform rotate-180" />
          </div>

          {/* Active Testimonial Card */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonialsData[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent shrink-0" />
                  ))}
                </div>

                {/* Main Quote */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic font-light">
                  "{testimonialsData[currentIndex].text}"
                </p>

                {/* Profile Header */}
                <div className="flex items-center gap-4 mt-4 border-t border-slate-50 pt-5">
                  <SafeImage
                    src={testimonialsData[currentIndex].image}
                    alt={testimonialsData[currentIndex].name}
                    className="w-12 h-12 rounded-xl object-cover shadow-md border border-slate-100 shrink-0"
                    fallbackIcon={User}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 text-sm font-display leading-tight">
                      {testimonialsData[currentIndex].name}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold mt-0.5 font-mono">
                      {testimonialsData[currentIndex].role}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls Bar */}
          <div className="flex items-center justify-between mt-8 border-t border-slate-100 pt-5 shrink-0">
            {/* Pagination dots */}
            <div className="flex gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer focus:outline-none ${
                    currentIndex === idx ? 'bg-primary w-6' : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Show slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors bg-white shadow-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors bg-white shadow-sm cursor-pointer focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
