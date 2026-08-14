import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ShieldCheck, Award, GraduationCap } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import SafeImage from './SafeImage';
import IMG from "../assets/hero.png"
const Hero = ({ onOpenApply }) => {
  const handleScrollToAbout = (e) => {
    e.preventDefault();
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Animation variants respecting prefers-reduced-motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 25, stiffness: 180 }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] pt-28 pb-16 flex items-center bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white overflow-hidden"
    >
      {/* Dynamic Background Overlays */}
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary-light/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Text & CTAs */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left gap-6"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-bold text-accent font-mono tracking-wider"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            ADMISSIONS OPEN • ACADEMIC YEAR 2026-2027
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight font-display leading-[1.1] text-slate-50"
          >
            Where <span className="text-accent">Curiosity</span> Meets Excellence & Character Leads.
          </motion.h1>

          {/* Tagline Description */}
          <motion.p 
            variants={itemVariants}
            className="text-slate-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-light"
          >
            Welcome to {siteConfig.schoolName}. We foster a nurturing environment where intellectual inquiry is fused with character development, preparing global leaders of tomorrow.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onOpenApply}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-primary-dark font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/35 hover:bg-accent-hover active:scale-98 transition-all cursor-pointer focus:outline-none"
            >
              Apply Online Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#about"
              onClick={handleScrollToAbout}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/10 hover:border-white/20 font-bold text-sm uppercase tracking-wider rounded-xl backdrop-blur-md active:scale-98 transition-all cursor-pointer focus:outline-none"
            >
              Explore School
            </a>
          </motion.div>

          {/* Micro Stats Row */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-6 mt-4 pt-6 border-t border-white/10 w-full"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase font-mono leading-none">Curriculum</p>
                <p className="text-sm text-slate-200 font-bold leading-tight mt-0.5">Cambridge & National</p>
              </div>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase font-mono leading-none">Placements</p>
                <p className="text-sm text-slate-200 font-bold leading-tight mt-0.5">98% University Success</p>
              </div>
            </div>
          </motion.div>

        </motion.div>

        {/* Right Column: Featured Image Area with Floating Badges */}
        <div className="lg:col-span-5 relative w-full flex justify-center items-center">
          
          {/* Main Rounded Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-[450px] aspect-[4/5] rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl"
          >
            <SafeImage 
              src={IMG}
              alt="Vission Grammar School Campus Activity"
              className="w-full h-full object-cover"
              fallbackIcon={GraduationCap}
            />
            {/* Dark gradient mask on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-transparent to-transparent" />
          </motion.div>

          {/* Floating Card 1: Years of Excellence */}
          <motion.div 
            variants={floatingVariants}
            animate="animate"
            className="absolute top-12 -left-6 sm:-left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100 max-w-[170px]"
          >
            <div className="w-10 h-10 rounded-xl bg-accent-light text-primary font-bold flex items-center justify-center text-lg shrink-0">
              25+
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-800 leading-tight">Years of</p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider leading-none">Excellence</p>
            </div>
          </motion.div>

          {/* Floating Card 2: Cambridge Certified Badge */}
          <motion.div 
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2.5, duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-16 -right-4 sm:-right-8 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white/10 max-w-[180px]"
          >
            <div className="w-10 h-10 rounded-xl bg-accent text-primary-dark font-bold flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-primary-dark" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-100 leading-tight">Cambridge</p>
              <p className="text-[10px] text-accent/80 font-bold uppercase tracking-wider leading-none">Registered School</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
