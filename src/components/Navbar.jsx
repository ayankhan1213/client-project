import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import siteConfig from '../config/siteConfig';

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "Facilities", href: "#facilities" },
  { label: "Faculty", href: "#faculty" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
];

const Navbar = ({ onOpenApply }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map(link => link.href.substring(1));
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0.1
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection('#' + entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId.substring(1));
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setIsOpen(false);
      setActiveSection(targetId);
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gray-200/60'
          : 'bg-primary-dark/85 backdrop-blur-sm py-5 border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo Branding */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div
              className="w-10 h-10 rounded-xl font-extrabold flex items-center justify-center text-lg shadow-md group-hover:scale-105 transition-transform font-display"
              style={{ background: '#14213D', color: '#ffffff', border: '2px solid rgba(255,255,255,0.15)' }}
            >
              {siteConfig.shortName}
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-base leading-tight tracking-wide font-display ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}>
                {siteConfig.schoolName}
              </span>
              <span className={`text-[9px] font-semibold tracking-widest uppercase ${
                isScrolled ? 'text-primary' : 'text-white/60'
              }`}>
                Grammar Education
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`text-sm font-semibold tracking-wide transition-colors relative py-1 focus:outline-none ${
                  isScrolled ? 'text-primary/70 hover:text-primary' : 'text-white/70 hover:text-white'
                } ${activeSection === link.href ? (isScrolled ? 'text-primary font-bold' : 'text-white font-bold') : ''}`}
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded"
                    style={{ background: '#14213D' }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenApply}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md active:scale-95 transition-all cursor-pointer focus:outline-none"
              style={{
                background: '#14213D',
                color: '#ffffff',
                boxShadow: '0 4px 14px rgba(20,33,61,0.3)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#1e2f57'}
              onMouseLeave={e => e.currentTarget.style.background = '#14213D'}
            >
              Apply Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-xl border cursor-pointer focus:outline-none ${
                isScrolled
                  ? 'border-gray-200 text-primary hover:bg-gray-50'
                  : 'border-white/10 text-white hover:bg-white/5'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Sidebar Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0"
              style={{ background: 'rgba(20,33,61,0.6)', backdropFilter: 'blur(4px)' }}
            />

            {/* Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] flex flex-col p-6 shadow-2xl z-10"
              style={{ background: '#14213D', color: '#ffffff', borderLeft: '1px solid rgba(255,255,255,0.07)' }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg font-extrabold flex items-center justify-center text-sm font-display"
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.15)' }}
                  >
                    {siteConfig.shortName}
                  </div>
                  <span className="font-bold text-sm tracking-wide font-display text-white uppercase">
                    {siteConfig.shortName} Portal
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white cursor-pointer focus:outline-none"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`flex items-center py-3 px-4 rounded-xl font-medium text-sm transition-all focus:outline-none ${
                      activeSection === link.href
                        ? 'font-bold text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                    style={activeSection === link.href ? { background: 'rgba(255,255,255,0.1)' } : {}}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Drawer Footer CTA */}
              <div className="pt-6 flex flex-col gap-3 shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <button
                  onClick={() => { setIsOpen(false); onOpenApply(); }}
                  className="w-full py-3 font-bold text-xs uppercase tracking-wider rounded-xl text-center shadow-md cursor-pointer transition-colors"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.15)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                >
                  Apply Online Now
                </button>
                <p className="text-[10px] text-center text-white/30 font-medium">
                  Office timings: {siteConfig.timings}
                </p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
