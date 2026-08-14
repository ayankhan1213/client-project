import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldAlert, Award, CheckCircle, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import Modal from './Modal';
import { useNotification } from '../context/NotificationContext';

const classesList = [
  "Playgroup", "Nursery", "Kindergarten",
  "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
  "Grade 6", "Grade 7", "Grade 8",
  "Grade 9 (Matric / O-Level)", "Grade 10 (Matric / O-Level)",
  "Grade 11 (Intermediate / A-Level)", "Grade 12 (Intermediate / A-Level)"
];

const ApplyModal = ({ isOpen, onClose }) => {
  const { showToast } = useNotification();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [appId, setAppId] = useState('');
  
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    applyingClass: '',
    previousSchool: '',
    parentName: '',
    phone: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (currentStep) => {
    const err = {};
    if (currentStep === 1) {
      if (!formData.studentName.trim()) err.studentName = "Student Name is required.";
      if (!formData.dob) err.dob = "Date of Birth is required.";
      if (!formData.applyingClass) err.applyingClass = "Applying Class is required.";
    } else if (currentStep === 2) {
      if (!formData.parentName.trim()) err.parentName = "Parent/Guardian Name is required.";
      if (!formData.phone.trim()) {
        err.phone = "Phone number is required.";
      } else if (!/^[0-9+\s-]{8,20}$/.test(formData.phone.trim())) {
        err.phone = "Invalid phone number format.";
      }
      if (!formData.email.trim()) {
        err.email = "Email address is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
        err.email = "Invalid email format.";
      }
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    } else {
      showToast("Please correct the validation errors before moving on.", "error");
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(2)) return;

    setLoading(true);

    // Simulate backend submission delay
    setTimeout(() => {
      const generatedId = "VGS-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);
      
      // Store application in localStorage
      const currentApplications = JSON.parse(localStorage.getItem('vgs_admissions') || '[]');
      currentApplications.push({
        ...formData,
        appId: generatedId,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('vgs_admissions', JSON.stringify(currentApplications));

      setAppId(generatedId);
      setLoading(false);
      setStep(4);
      showToast("Application submitted successfully!", "success");
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      studentName: '',
      dob: '',
      applyingClass: '',
      previousSchool: '',
      parentName: '',
      phone: '',
      email: '',
      message: ''
    });
    setErrors({});
    setStep(1);
    setAppId('');
    onClose();
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.25 }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.2 }
    })
  };

  // Helper title for Modal
  const modalTitles = {
    1: "Admission: Student Information",
    2: "Admission: Parent Information",
    3: "Admission: Review Details",
    4: "Application Submitted!"
  };

  return (
    <Modal isOpen={isOpen} onClose={step === 4 ? handleReset : onClose} title={modalTitles[step]} size="lg">
      <div className="flex flex-col gap-6 relative">
        
        {/* Progress Tracker (Steps 1-3) */}
        {step < 4 && (
          <div className="w-full flex items-center justify-between border-b border-slate-100 pb-5 shrink-0">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all`}
                style={step === s
                  ? { background: '#14213D', color: '#ffffff', boxShadow: '0 0 0 4px rgba(20,33,61,0.15)' }
                  : step > s
                    ? { background: '#14213D', color: '#ffffff', opacity: 0.6 }
                    : { background: '#f1f5f9', color: 'rgba(20,33,61,0.4)' }
                }>
                  {s === 1 && <User className="w-4 h-4" />}
                  {s === 2 && <ShieldAlert className="w-4 h-4" />}
                  {s === 3 && <Award className="w-4 h-4" />}
                </span>
                <span className={`text-xs font-semibold hidden sm:inline`}
                  style={{ color: step === s ? '#14213D' : 'rgba(20,33,61,0.35)' }}>
                  {s === 1 && "Student Details"}
                  {s === 2 && "Parent Details"}
                  {s === 3 && "Review & Submit"}
                </span>
                {s < 3 && <div className="h-0.5 w-8 sm:w-16 bg-slate-200 rounded self-center ml-2 hidden sm:block" />}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-1 overflow-x-hidden min-h-[300px]">
          <AnimatePresence mode="wait" initial={false}>
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Student Full Name *</label>
                    <input
                      type="text"
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      placeholder="e.g. Muhammad Rohan"
                      className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors ${
                        errors.studentName ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                      }`}
                    />
                    {errors.studentName && <span className="text-xs text-rose-500 font-medium">{errors.studentName}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date of Birth *</label>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors ${
                        errors.dob ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                      }`}
                    />
                    {errors.dob && <span className="text-xs text-rose-500 font-medium">{errors.dob}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Class Applying For *</label>
                    <select
                      name="applyingClass"
                      value={formData.applyingClass}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors cursor-pointer ${
                        errors.applyingClass ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                      }`}
                    >
                      <option value="">-- Choose Class --</option>
                      {classesList.map((cls) => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                    {errors.applyingClass && <span className="text-xs text-rose-500 font-medium">{errors.applyingClass}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Previous School (If Any)</label>
                    <input
                      type="text"
                      name="previousSchool"
                      value={formData.previousSchool}
                      onChange={handleChange}
                      placeholder="e.g. Beaconhouse School System"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 bg-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Parent / Guardian Full Name *</label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="e.g. Muhammad Aslam"
                    className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors ${
                      errors.parentName ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                    }`}
                  />
                  {errors.parentName && <span className="text-xs text-rose-500 font-medium">{errors.parentName}</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Contact Phone *</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +92 300 1234567"
                      className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors ${
                        errors.phone ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                      }`}
                    />
                    {errors.phone && <span className="text-xs text-rose-500 font-medium">{errors.phone}</span>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Parent Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. parent@domain.com"
                      className={`w-full px-4 py-2.5 rounded-lg border text-slate-800 bg-white focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-400 focus:ring-1 focus:ring-rose-400' : 'border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent'
                      }`}
                    />
                    {errors.email && <span className="text-xs text-rose-500 font-medium">{errors.email}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Remarks / Support Request Details</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter any medical, physical support queries or questions about scholarship evaluation..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 bg-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col gap-3">
                  <h4 className="font-bold text-slate-800 text-sm border-b border-slate-200/60 pb-2">Student Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                    <p><span className="font-semibold text-slate-400">Student Name:</span> <span className="text-slate-800 font-medium">{formData.studentName}</span></p>
                    <p><span className="font-semibold text-slate-400">Date of Birth:</span> <span className="text-slate-800 font-medium">{formData.dob}</span></p>
                    <p><span className="font-semibold text-slate-400">Class Applying For:</span> <span className="text-slate-800 font-semibold text-primary">{formData.applyingClass}</span></p>
                    <p><span className="font-semibold text-slate-400">Previous School:</span> <span className="text-slate-800 font-medium">{formData.previousSchool || 'None'}</span></p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col gap-3">
                  <h4 className="font-bold text-slate-800 text-sm border-b border-slate-200/60 pb-2">Parent / Guardian Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                    <p><span className="font-semibold text-slate-400">Parent Name:</span> <span className="text-slate-800 font-medium">{formData.parentName}</span></p>
                    <p><span className="font-semibold text-slate-400">Phone Number:</span> <span className="text-slate-800 font-medium">{formData.phone}</span></p>
                    <p className="sm:col-span-2"><span className="font-semibold text-slate-400">Email:</span> <span className="text-slate-800 font-medium">{formData.email}</span></p>
                    {formData.message && (
                      <p className="sm:col-span-2"><span className="font-semibold text-slate-400 font-mono">Remarks:</span> <span className="text-slate-600 block mt-1 bg-white p-2 rounded border border-slate-200/50">{formData.message}</span></p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-accent-light text-primary-light text-xs font-semibold p-3 rounded-lg border border-accent/20">
                  <Info className="w-4 h-4 shrink-0 text-primary-light mt-0.5" />
                  <span>By submitting this application, you confirm that the entered details are accurate and agree to follow VGS admission policies and screening tests.</span>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center text-center gap-5 py-6"
              >
                <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce" />
                
                <div className="flex flex-col gap-2">
                  <h4 className="text-2xl font-bold text-slate-800">Application Submitted Successfully!</h4>
                  <p className="text-slate-500 text-sm max-w-md">Your application for Vission Grammar School admissions has been registered in our system. Save the tracking ID below for screening evaluations.</p>
                </div>

                <div className="bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4 px-6 flex flex-col gap-1 items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tracking Reference ID</span>
                  <span className="text-2xl font-mono font-bold text-primary tracking-widest">{appId}</span>
                </div>

                <div className="flex flex-col gap-2 text-xs text-slate-400 max-w-sm mt-2">
                  <p>Our Admission Desk will contact you at <span className="font-semibold text-slate-600">{formData.email}</span> and <span className="font-semibold text-slate-600">{formData.phone}</span> within 2 working days to schedule the entry exam.</p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 px-6 py-2.5 font-bold rounded-lg shadow-md transition-colors focus:outline-none cursor-pointer"
                  style={{ background: '#14213D', color: '#ffffff' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#1e2f57'}
                  onMouseLeave={e => e.currentTarget.style.background = '#14213D'}
                >
                  Done & Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* Action Controls (Steps 1-3) */}
        {step < 4 && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 shrink-0 bg-slate-50/50 px-6 -mx-6 -mb-6 pb-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center gap-2 font-bold text-sm px-4 py-2.5 rounded-lg border transition-all cursor-pointer`}
              style={step === 1
                ? { borderColor: '#f1f5f9', color: 'rgba(20,33,61,0.25)', pointerEvents: 'none' }
                : { borderColor: 'rgba(20,33,61,0.15)', color: '#14213D', background: '#ffffff' }
              }
              onMouseEnter={e => { if (step > 1) e.currentTarget.style.background = '#f8fafc'; }}
              onMouseLeave={e => { if (step > 1) e.currentTarget.style.background = '#ffffff'; }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 font-bold text-sm px-5 py-2.5 rounded-lg shadow-md transition-all cursor-pointer focus:outline-none"
                style={{ background: '#14213D', color: '#ffffff' }}
                onMouseEnter={e => e.currentTarget.style.background = '#1e2f57'}
                onMouseLeave={e => e.currentTarget.style.background = '#14213D'}
              >
                Next Step
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all disabled:opacity-75 cursor-pointer focus:outline-none"
                style={{ background: '#14213D', color: '#ffffff' }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#1e2f57'; }}
                onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#14213D'; }}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application
                    <CheckCircle className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </div>
    </Modal>
  );
};

export default ApplyModal;
