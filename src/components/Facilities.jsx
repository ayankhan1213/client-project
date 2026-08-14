import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Beaker, Cpu, Book, Trophy, Tv, Coffee, Truck, MonitorPlay, CheckSquare, Image } from 'lucide-react';
import facilitiesData from '../data/facilities';
import Modal from './Modal';
import SafeImage from './SafeImage';

// Map icon strings to Lucide components
const iconMap = {
  Beaker: <Beaker className="w-5 h-5 text-accent" />,
  Cpu: <Cpu className="w-5 h-5 text-accent" />,
  Book: <Book className="w-5 h-5 text-accent" />,
  Trophy: <Trophy className="w-5 h-5 text-accent" />,
  Tv: <Tv className="w-5 h-5 text-accent" />,
  Coffee: <Coffee className="w-5 h-5 text-accent" />,
  Truck: <Truck className="w-5 h-5 text-accent" />,
  MonitorPlay: <MonitorPlay className="w-5 h-5 text-accent" />
};

const Facilities = () => {
  const [selectedFacility, setSelectedFacility] = useState(null);

  return (
    <section id="facilities" className="py-24 bg-white relative">
      <div className="absolute top-12 right-12 w-80 h-80 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            VGS Campus
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            World-Class Infrastructure & Facilities
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-2xl text-sm sm:text-base leading-relaxed mt-2">
            Our campus is purposefully built to support scholastic excellence, digital research, physical development, and structural safety.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilitiesData.map((fac) => (
            <motion.div
              key={fac.id}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setSelectedFacility(fac)}
              className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedFacility(fac); }}
              aria-label={`View details of ${fac.title}`}
            >
              <div>
                {/* Visual Area */}
                <div className="relative aspect-video w-full bg-slate-200 overflow-hidden">
                  <SafeImage
                    src={fac.image}
                    alt={fac.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackIcon={Image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-3 left-3 w-8 h-8 rounded-lg bg-primary/90 backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-md">
                    {React.cloneElement(iconMap[fac.iconName], { className: "w-4.5 h-4.5 text-accent" })}
                  </div>
                </div>

                {/* Typography */}
                <div className="p-5">
                  <h3 className="font-bold text-slate-800 text-base leading-tight group-hover:text-primary transition-colors font-display">
                    {fac.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed mt-2 font-light line-clamp-2">
                    {fac.description}
                  </p>
                </div>
              </div>

              {/* Action indicator row */}
              <div className="p-5 pt-0 text-right">
                <span className="text-[10px] font-bold text-primary group-hover:text-accent uppercase tracking-widest transition-colors font-mono">
                  Explore Details →
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Facility Details Modal */}
      <Modal
        isOpen={selectedFacility !== null}
        onClose={() => setSelectedFacility(null)}
        title={selectedFacility ? `${selectedFacility.title} | Facility Showcase` : ''}
        size="lg"
      >
        {selectedFacility && (
          <div className="flex flex-col gap-6">
            
            {/* Header Image */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-100 shadow-md bg-slate-100">
              <SafeImage
                src={selectedFacility.image}
                alt={selectedFacility.title}
                className="w-full h-full object-cover"
                fallbackIcon={Image}
              />
            </div>

            {/* Description Details */}
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-slate-800 text-base font-display">Description & Specifications</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{selectedFacility.details}</p>
            </div>

            {/* Highlights bullets */}
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 text-slate-600 text-sm">
              <h5 className="font-bold text-slate-800 text-sm uppercase tracking-wider font-mono">Key Highlights</h5>
              <div className="flex flex-col gap-2">
                {selectedFacility.highlights.map((high, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckSquare className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700 font-medium">{high}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button controls */}
            <div className="flex justify-end border-t border-slate-100 pt-4 mt-2">
              <button
                onClick={() => setSelectedFacility(null)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer focus:outline-none"
              >
                Close Facility Info
              </button>
            </div>

          </div>
        )}
      </Modal>

    </section>
  );
};

export default Facilities;
