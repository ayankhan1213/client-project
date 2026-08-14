import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight, ShieldAlert } from 'lucide-react';
import eventsData from '../data/events';
import Modal from './Modal';
import SafeImage from './SafeImage';

const categories = ["All", "Academic", "Sports", "Cultural", "Workshops"];

const Events = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Filter Events
  const filteredEvents = eventsData.filter((ev) => {
    return selectedCat === 'All' || ev.category === selectedCat;
  });

  return (
    <section id="events" className="py-24 bg-slate-50 relative">
      <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            VGS Diary
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            Upcoming Events & Seminars
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-2xl text-sm sm:text-base leading-relaxed mt-2">
            Stay up-to-date with our active school life. Join us in science fairs, sports championships, workshops, and dramas.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-12 shrink-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer focus:outline-none ${
                selectedCat === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((ev) => (
              <motion.div
                key={ev.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo area */}
                  <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                      fallbackIcon={Calendar}
                    />
                    <div className="absolute bottom-3 left-3 bg-primary-dark/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-white/5 font-mono">
                      {ev.category}
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="p-6 flex flex-col gap-3">
                    {/* Date Row */}
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-accent">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ev.date}</span>
                    </div>

                    <h3 className="font-bold text-slate-800 text-lg leading-tight font-display hover:text-primary transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                      {ev.description}
                    </p>
                  </div>
                </div>

                {/* Location Footer / Button */}
                <div className="p-6 pt-0 flex flex-col gap-4 border-t border-slate-50 mt-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    <span className="truncate">{ev.location}</span>
                  </div>
                  <button
                    onClick={() => setSelectedEvent(ev)}
                    className="w-full py-2.5 bg-slate-50 hover:bg-accent hover:text-primary-dark text-slate-600 font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-slate-100/50 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {filteredEvents.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center text-center py-12 gap-2 text-slate-400">
              <ShieldAlert className="w-12 h-12 stroke-[1.5]" />
              <h4 className="font-bold text-slate-600 text-lg font-display">No Events Listed</h4>
              <p className="text-slate-400 text-sm max-w-sm">We currently do not have any scheduled events under the "{selectedCat}" category.</p>
            </div>
          )}
        </div>

      </div>

      {/* Event Details Modal */}
      <Modal
        isOpen={selectedEvent !== null}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent ? `${selectedEvent.title} | Agenda` : ''}
        size="lg"
      >
        {selectedEvent && (
          <div className="flex flex-col gap-6">
            
            {/* Image */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-100 shadow-md bg-slate-100">
              <SafeImage
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
                fallbackIcon={Calendar}
              />
            </div>

            {/* Quick Metadata Block */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-100 py-4 my-1 bg-slate-50/50 px-4 -mx-6">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase leading-none">Date</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{selectedEvent.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase leading-none">Time Slot</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{selectedEvent.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase leading-none">Location Venue</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5 truncate max-w-[150px]">{selectedEvent.location}</p>
                </div>
              </div>
            </div>

            {/* Event Description Details */}
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-slate-800 text-base font-display">Event Agenda & Overview</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{selectedEvent.details}</p>
            </div>

            {/* Modal Controls */}
            <div className="flex justify-end border-t border-slate-100 pt-4 mt-2">
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer focus:outline-none"
              >
                Close Details
              </button>
            </div>

          </div>
        )}
      </Modal>

    </section>
  );
};

export default Events;
