import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import faqsData from '../data/faqs';

const FAQItem = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-md shadow-slate-200/20 overflow-hidden transition-all duration-300">
      
      {/* Accordion Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-slate-800 text-sm sm:text-base hover:bg-slate-50/50 cursor-pointer focus:outline-none transition-colors"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-3 pr-4 leading-snug font-display">
          <HelpCircle className="w-5 h-5 text-accent shrink-0" />
          {faq.question}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`} />
      </button>

      {/* Accordion Body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-slate-50/35 border-t border-slate-50"
          >
            <div className="px-6 py-5 text-slate-500 text-xs sm:text-sm leading-relaxed font-light">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="absolute top-10 right-10 w-80 h-80 dot-grid opacity-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent-light/50 px-3 py-1 rounded-full text-primary-dark font-mono">
            Support Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-accent rounded mt-1" />
          <p className="text-slate-500 max-w-xl text-sm leading-relaxed mt-2">
            Find answers to common queries regarding registrations, documents, tuition payments, transportation, and timings.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="flex flex-col gap-4">
          {faqsData.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
