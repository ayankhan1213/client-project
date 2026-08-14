import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Calendar, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';
import siteConfig from '../config/siteConfig';

const btnBase = {
  background: '#14213D',
  color: '#ffffff',
  border: 'none',
};
const btnHover = { background: '#1e2f57' };

const Admissions = ({ onOpenApply }) => {
  const [activeTab, setActiveTab] = useState('requirements');

  const stepsList = [
    { step: "01", title: "Apply Online", text: "Click the 'Apply Now' CTA to fill out the 3-step registration wizard and receive a tracking ID." },
    { step: "02", title: "Entrance Exam", text: "Bring the student for academic diagnostic evaluations in English, Math, and Sciences." },
    { step: "03", title: "Parent Interview", text: "A formal interaction between the principal and parents to align on educational goals." },
    { step: "04", title: "Fee Clearance", text: "Submit security deposit and tuition fee challenge within 5 days of receiving admission letter." }
  ];

  const requirementsList = [
    "Copy of Student's Birth Certificate or B-Form",
    "2 Passport-sized photographs of the student",
    "Copies of Father's and Mother's/Guardian's National ID Cards",
    "Previous School Leaving Certificate (Grade 2 and above)",
    "Last academic report card / transcript from previous institute",
    "Certified medical reports (applicable only for special support request cases)"
  ];

  const datesList = [
    { event: "Online Registrations Begin", date: "September 01, 2026", type: "open" },
    { event: "Registration Deadline (Phase 1)", date: "October 10, 2026", type: "deadline" },
    { event: "Entry Assessment Examinations", date: "October 15 - 18, 2026", type: "exam" },
    { event: "Announcement of Selected Candidates", date: "October 22, 2026", type: "result" },
    { event: "Commencement of Classes (Academic Year)", date: "November 02, 2026", type: "start" }
  ];

  const feesList = [
    { grade: "Early Years (Playgroup - KG)", admission: "$200", tuition: "$120 / Month" },
    { grade: "Primary School (Grades 1-5)", admission: "$250", tuition: "$150 / Month" },
    { grade: "Middle School (Grades 6-8)", admission: "$280", tuition: "$180 / Month" },
    { grade: "Secondary School (Grades 9-10)", admission: "$320", tuition: "$220 / Month" },
    { grade: "Higher Secondary (College)", admission: "$350", tuition: "$260 / Month" }
  ];

  const tabs = [
    { id: 'requirements', icon: <FileText className="w-4 h-4" />, label: 'Criteria & Docs' },
    { id: 'dates', icon: <Calendar className="w-4 h-4" />, label: 'Key Dates' },
    { id: 'fees', icon: <CreditCard className="w-4 h-4" />, label: 'Fee Structure' },
  ];

  return (
    <section id="admissions" className="py-24 bg-white relative">
      <div className="absolute top-10 left-10 w-96 h-96 dot-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono"
            style={{ background: 'rgba(20,33,61,0.07)', color: '#14213D' }}>
            Admission Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight" style={{ color: '#14213D' }}>
            Enrollment Process & Guidelines
          </h2>
          <div className="w-16 h-1 rounded mt-1" style={{ background: '#14213D' }} />
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed mt-2" style={{ color: 'rgba(20,33,61,0.55)' }}>
            Admissions for the upcoming academic year are active. Follow the steps below or check details on criteria, dates, and fees.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left: Timeline Steps */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="text-2xl font-bold font-display" style={{ color: '#14213D' }}>Step-by-Step Enrollment Pathway</h3>
            <div className="flex flex-col gap-6 mt-4">
              {stepsList.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start relative group">
                  <div
                    className="w-10 h-10 rounded-xl font-bold flex items-center justify-center text-sm shrink-0 transition-all"
                    style={{ background: '#ffffff', border: '1.5px solid rgba(20,33,61,0.15)', color: '#14213D' }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#14213D'; e.currentTarget.style.color = '#ffffff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#14213D'; }}
                  >
                    {step.step}
                  </div>
                  {idx < stepsList.length - 1 && (
                    <div className="absolute left-5 top-10 bottom-[-24px] w-0.5" style={{ background: 'rgba(20,33,61,0.08)' }} />
                  )}
                  <div>
                    <h4 className="font-bold text-base leading-none mb-1.5" style={{ color: '#14213D' }}>{step.title}</h4>
                    <p className="text-xs sm:text-sm leading-relaxed font-light" style={{ color: 'rgba(20,33,61,0.55)' }}>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tabbed Info */}
          <div className="lg:col-span-6 flex flex-col rounded-3xl p-6 sm:p-8" style={{ background: '#f8fafc', border: '1.5px solid rgba(20,33,61,0.07)' }}>

            {/* Tabs */}
            <div className="flex gap-2 pb-4 mb-6 overflow-x-auto shrink-0" style={{ borderBottom: '1.5px solid rgba(20,33,61,0.08)' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer focus:outline-none"
                  style={activeTab === tab.id
                    ? { background: '#14213D', color: '#ffffff', boxShadow: '0 4px 12px rgba(20,33,61,0.25)' }
                    : { background: '#ffffff', color: 'rgba(20,33,61,0.5)', border: '1px solid rgba(20,33,61,0.1)' }
                  }
                  onMouseEnter={e => { if (activeTab !== tab.id) e.currentTarget.style.color = '#14213D'; }}
                  onMouseLeave={e => { if (activeTab !== tab.id) e.currentTarget.style.color = 'rgba(20,33,61,0.5)'; }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Panels */}
            <div className="flex-1 min-h-[250px]">
              <AnimatePresence mode="wait">
                {activeTab === 'requirements' && (
                  <motion.div key="requirements" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}
                    className="flex flex-col gap-4 text-sm" style={{ color: 'rgba(20,33,61,0.7)' }}>
                    <h4 className="font-bold text-base mb-2" style={{ color: '#14213D' }}>Required Certificates & Copies</h4>
                    <div className="flex flex-col gap-2.5">
                      {requirementsList.map((req, idx) => (
                        <div key={idx} className="flex gap-2.5 items-start">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#14213D' }} />
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'dates' && (
                  <motion.div key="dates" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}
                    className="flex flex-col gap-4 text-sm" style={{ color: 'rgba(20,33,61,0.7)' }}>
                    <h4 className="font-bold text-base mb-2 font-display" style={{ color: '#14213D' }}>Admissions Calendar (Phase 1)</h4>
                    <div className="flex flex-col gap-3">
                      {datesList.map((d, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 rounded-xl gap-2"
                          style={{ background: '#ffffff', border: '1px solid rgba(20,33,61,0.07)', boxShadow: '0 1px 4px rgba(20,33,61,0.04)' }}>
                          <span className="font-semibold leading-tight text-xs sm:text-sm" style={{ color: '#14213D' }}>{d.event}</span>
                          <span className={`px-3 py-1 rounded-lg text-xs font-mono font-bold whitespace-nowrap ${
                            d.type === 'deadline'
                              ? 'bg-red-50 text-red-600 border border-red-100'
                              : d.type === 'start'
                                ? 'bg-green-50 text-green-700 border border-green-100'
                                : 'border'
                          }`}
                          style={d.type !== 'deadline' && d.type !== 'start' ? { background: 'rgba(20,33,61,0.05)', color: '#14213D', borderColor: 'rgba(20,33,61,0.1)' } : {}}>
                            {d.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'fees' && (
                  <motion.div key="fees" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}
                    className="flex flex-col gap-4 text-sm" style={{ color: 'rgba(20,33,61,0.7)' }}>
                    <h4 className="font-bold text-base mb-2 font-display" style={{ color: '#14213D' }}>Fee Schedule (USD)</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs sm:text-sm border-collapse">
                        <thead>
                          <tr className="text-[10px] font-bold uppercase" style={{ borderBottom: '1.5px solid rgba(20,33,61,0.1)', color: 'rgba(20,33,61,0.4)' }}>
                            <th className="py-2">Class Bracket</th>
                            <th className="py-2">One-time Fee</th>
                            <th className="py-2">Tuition Fee</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feesList.map((f, i) => (
                            <tr key={i} className="transition-colors" style={{ borderBottom: '1px solid rgba(20,33,61,0.05)' }}
                              onMouseEnter={e => e.currentTarget.style.background = 'rgba(20,33,61,0.03)'}
                              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                              <td className="py-3 font-semibold" style={{ color: '#14213D' }}>{f.grade}</td>
                              <td className="py-3 font-mono font-medium" style={{ color: 'rgba(20,33,61,0.6)' }}>{f.admission}</td>
                              <td className="py-3 font-mono font-bold" style={{ color: '#14213D' }}>{f.tuition}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* CTA Application Card */}
        <div className="mt-16 rounded-3xl p-8 shadow-xl text-center flex flex-col items-center gap-4 relative overflow-hidden"
          style={{ background: '#14213D', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="absolute inset-0 dot-grid opacity-5 pointer-events-none" />
          <h3 className="text-2xl font-bold font-display relative z-10 text-white">Ready to Join VGS Academic Community?</h3>
          <p className="text-sm max-w-xl relative z-10 leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Skip physical office visits. Secure your child's online assessment code in less than 3 minutes by triggering our digital application form.
          </p>
          <button
            onClick={onOpenApply}
            className="mt-2 flex items-center gap-2 px-8 py-3.5 font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer focus:outline-none relative z-10"
            style={{ background: '#ffffff', color: '#14213D' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.88)'}
            onMouseLeave={e => e.currentTarget.style.background = '#ffffff'}
          >
            Apply Online Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Admissions;
