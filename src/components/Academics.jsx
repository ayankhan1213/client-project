import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Baby, BookOpen, GraduationCap, School, Award, Clock, Users, BookOpenCheck } from 'lucide-react';
import academicsData from '../data/academics';
import Modal from './Modal';

const iconMap = {
  Baby: <Baby className="w-6 h-6" style={{ color: '#ffffff' }} />,
  BookOpen: <BookOpen className="w-6 h-6" style={{ color: '#ffffff' }} />,
  GraduationCap: <GraduationCap className="w-6 h-6" style={{ color: '#ffffff' }} />,
  School: <School className="w-6 h-6" style={{ color: '#ffffff' }} />,
  Award: <Award className="w-6 h-6" style={{ color: '#ffffff' }} />
};

const Academics = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  return (
    <section id="academics" className="py-24 relative" style={{ background: '#f8fafc' }}>
      <div className="absolute inset-0 dot-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono"
            style={{ background: 'rgba(20,33,61,0.07)', color: '#14213D' }}>
            Academic Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight" style={{ color: '#14213D' }}>
            Comprehensive Learning Pathways
          </h2>
          <div className="w-16 h-1 rounded mt-1" style={{ background: '#14213D' }} />
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed mt-2" style={{ color: 'rgba(20,33,61,0.55)' }}>
            We structure our educational levels to meet developmental milestones, challenging students with intellectual coursework and research models.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {academicsData.map((prog) => (
            <motion.div
              key={prog.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300"
              style={{ border: '1.5px solid rgba(20,33,61,0.08)', boxShadow: '0 2px 12px rgba(20,33,61,0.06)' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(20,33,61,0.13)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(20,33,61,0.06)'; }}
            >
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md" style={{ background: '#14213D' }}>
                  {iconMap[prog.iconName]}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold text-lg font-display leading-tight" style={{ color: '#14213D' }}>{prog.title}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider font-mono" style={{ color: 'rgba(20,33,61,0.4)' }}>
                    {prog.range.split('(')[0]}
                  </span>
                </div>
                <p className="text-xs leading-relaxed font-light" style={{ color: 'rgba(20,33,61,0.55)' }}>
                  {prog.description}
                </p>
              </div>

              {/* Learn More Button — starts #14213D, hover lighter navy */}
              <button
                onClick={() => setSelectedProgram(prog)}
                className="mt-6 w-full py-2.5 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer focus:outline-none"
                style={{ background: '#14213D', color: '#ffffff' }}
                onMouseEnter={e => e.currentTarget.style.background = '#1e2f57'}
                onMouseLeave={e => e.currentTarget.style.background = '#14213D'}
              >
                Learn More
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Program Details Modal */}
      <Modal
        isOpen={selectedProgram !== null}
        onClose={() => setSelectedProgram(null)}
        title={selectedProgram ? `${selectedProgram.title} | Curriculum Details` : ''}
        size="lg"
      >
        {selectedProgram && (
          <div className="flex flex-col gap-6">

            {/* Range Banner */}
            <div className="p-5 rounded-2xl flex items-center gap-3" style={{ background: '#14213D' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.1)' }}>
                {React.cloneElement(iconMap[selectedProgram.iconName], { className: "w-6 h-6" })}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider font-mono" style={{ color: 'rgba(255,255,255,0.5)' }}>Educational Bracket</p>
                <p className="font-bold text-base sm:text-lg tracking-wide leading-tight text-white">{selectedProgram.range}</p>
              </div>
            </div>

            {/* Program Overview */}
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-base font-display" style={{ color: '#14213D' }}>Program Overview</h4>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(20,33,61,0.65)' }}>{selectedProgram.longDescription}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 my-2 px-4 -mx-6"
              style={{ borderTop: '1px solid rgba(20,33,61,0.07)', borderBottom: '1px solid rgba(20,33,61,0.07)', background: '#f8fafc' }}>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 shrink-0" style={{ color: '#14213D' }} />
                <div>
                  <p className="text-[10px] font-semibold uppercase leading-none" style={{ color: 'rgba(20,33,61,0.4)' }}>Classroom Ratio</p>
                  <p className="text-xs font-bold mt-0.5" style={{ color: '#14213D' }}>{selectedProgram.stats.ratio}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 shrink-0" style={{ color: '#14213D' }} />
                <div>
                  <p className="text-[10px] font-semibold uppercase leading-none" style={{ color: 'rgba(20,33,61,0.4)' }}>Activities / Subjects</p>
                  <p className="text-xs font-bold mt-0.5" style={{ color: '#14213D' }}>{selectedProgram.stats.activities}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 shrink-0" style={{ color: '#14213D' }} />
                <div>
                  <p className="text-[10px] font-semibold uppercase leading-none" style={{ color: 'rgba(20,33,61,0.4)' }}>Daily Hours</p>
                  <p className="text-xs font-bold mt-0.5" style={{ color: '#14213D' }}>{selectedProgram.stats.hours}</p>
                </div>
              </div>
            </div>

            {/* Core Subjects */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bold text-base font-display" style={{ color: '#14213D' }}>Core Subject Focus</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProgram.subjects.map((sub, i) => (
                  <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: '#f8fafc', border: '1px solid rgba(20,33,61,0.07)' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#14213D' }} />
                    <span className="text-xs font-medium leading-tight" style={{ color: 'rgba(20,33,61,0.7)' }}>{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <div className="flex justify-end pt-4" style={{ borderTop: '1px solid rgba(20,33,61,0.07)' }}>
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-6 py-2.5 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer focus:outline-none"
                style={{ background: '#14213D', color: '#ffffff' }}
                onMouseEnter={e => e.currentTarget.style.background = '#1e2f57'}
                onMouseLeave={e => e.currentTarget.style.background = '#14213D'}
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

export default Academics;
