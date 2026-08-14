import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Context Providers
import { NotificationProvider } from './context/NotificationContext';

// Layout & Reusable Components
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import ApplyModal from './components/ApplyModal';

// Page Sections
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Academics from './components/Academics';
import Admissions from './components/Admissions';
import Faculty from './components/Faculty';
import Facilities from './components/Facilities';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function MainLayout() {
  const [loading, setLoading] = useState(true);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  return (
    <>
      {/* Animated preloader visible on initial load */}
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main website contents fade in once preloader completes */}
      {!loading && (
        <div className="animate-fade-in flex flex-col min-h-screen">
          {/* Header Navigation */}
          <Navbar onOpenApply={() => setIsApplyOpen(true)} />
          
          {/* Section stack */}
          <main className="flex-1">
            <Hero onOpenApply={() => setIsApplyOpen(true)} />
            <Stats />
            <About />
            <Academics />
            <Admissions onOpenApply={() => setIsApplyOpen(true)} />
            <Faculty />
            <Facilities />
            <Events />
            <Gallery />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>
          
          {/* Footer controls & Legal sections */}
          <Footer onOpenApply={() => setIsApplyOpen(true)} />
          
          {/* Floating Actions */}
          <WhatsAppButton />
          
          {/* Shared Admissions Form Wizard */}
          <ApplyModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <NotificationProvider>
      <MainLayout />
    </NotificationProvider>
  );
}

export default App;
