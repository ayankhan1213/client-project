import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import { useNotification } from '../context/NotificationContext';

const Contact = () => {
  const { showToast } = useNotification();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const err = {};
    if (!formData.name.trim()) err.name = "Name is required.";
    if (!formData.subject.trim()) err.subject = "Subject is required.";
    if (!formData.message.trim()) { err.message = "Message is required."; }
    else if (formData.message.trim().length < 10) { err.message = "Message must be at least 10 characters long."; }
    if (!formData.email.trim()) { err.email = "Email is required."; }
    else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) { err.email = "Invalid email format."; }
    if (formData.phone.trim() && !/^[0-9+\s-]{8,20}$/.test(formData.phone.trim())) { err.phone = "Invalid phone number format."; }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) { showToast("Please fill out all required fields correctly.", "error"); return; }
    setLoading(true);
    setTimeout(() => {
      const currentMessages = JSON.parse(localStorage.getItem('vgs_contact_messages') || '[]');
      currentMessages.push({ ...formData, submittedAt: new Date().toISOString() });
      localStorage.setItem('vgs_contact_messages', JSON.stringify(currentMessages));
      setLoading(false);
      showToast("Message sent successfully! We will get back to you shortly.", "success");
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1200);
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border text-sm bg-white focus:outline-none transition-colors ${
      errors[field] ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-gray-200 focus:border-[#14213D] focus:ring-1 focus:ring-[#14213D]'
    }`;

  const infoCards = [
    { icon: <Phone className="w-5 h-5" style={{ color: '#14213D' }} />, label: "Phone Numbers", value: siteConfig.phone },
    { icon: <Mail className="w-5 h-5" style={{ color: '#14213D' }} />, label: "Email Support", value: siteConfig.email, isEmail: true },
    { icon: <MapPin className="w-5 h-5" style={{ color: '#14213D' }} />, label: "Address", value: siteConfig.address },
    { icon: <Clock className="w-5 h-5" style={{ color: '#14213D' }} />, label: "Office Timings", value: siteConfig.timings },
  ];

  return (
    <section id="contact" className="py-24 relative" style={{ background: '#f8fafc' }}>
      <div className="absolute inset-0 dot-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono"
            style={{ background: 'rgba(20,33,61,0.07)', color: '#14213D' }}>
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight" style={{ color: '#14213D' }}>
            Contact VGS Campus Directory
          </h2>
          <div className="w-16 h-1 rounded mt-1" style={{ background: '#14213D' }} />
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed mt-2" style={{ color: 'rgba(20,33,61,0.55)' }}>
            Have questions about admissions, curricula, or administrative support? Write us a message or visit our campus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left: Info Cards + Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((card, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl flex gap-3.5 items-start"
                  style={{ border: '1.5px solid rgba(20,33,61,0.08)', boxShadow: '0 2px 10px rgba(20,33,61,0.05)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(20,33,61,0.06)', border: '1px solid rgba(20,33,61,0.08)' }}>
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider font-mono" style={{ color: '#14213D' }}>{card.label}</h4>
                    {card.isEmail
                      ? <a href={`mailto:${card.value}`} className="text-xs font-bold mt-1 block truncate max-w-[150px]"
                          style={{ color: '#14213D' }}>{card.value}</a>
                      : <p className="text-xs mt-1 leading-tight" style={{ color: 'rgba(20,33,61,0.6)' }}>{card.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="flex-1 min-h-[250px] rounded-3xl overflow-hidden"
              style={{ border: '1.5px solid rgba(20,33,61,0.1)', boxShadow: '0 4px 16px rgba(20,33,61,0.07)' }}>
              <iframe
                title="Vission Grammar School Location Map"
                src={siteConfig.mapEmbedUrl}
                width="100%" height="100%"
                style={{ border: 0, minHeight: '250px', display: 'block' }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl"
            style={{ border: '1.5px solid rgba(20,33,61,0.08)', boxShadow: '0 4px 24px rgba(20,33,61,0.07)' }}>
            <h3 className="text-2xl font-bold font-display mb-6" style={{ color: '#14213D' }}>Send an Inquiry Message</h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(20,33,61,0.5)' }}>Your Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange}
                    placeholder="e.g. Ali Ahmed" className={inputClass('name')} style={{ color: '#14213D' }} />
                  {errors.name && <span className="text-xs text-red-500 font-medium">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(20,33,61,0.5)' }}>Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="e.g. client@domain.com" className={inputClass('email')} style={{ color: '#14213D' }} />
                  {errors.email && <span className="text-xs text-red-500 font-medium">{errors.email}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(20,33,61,0.5)' }}>Phone Number (Optional)</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="e.g. +92 300 1234567" className={inputClass('phone')} style={{ color: '#14213D' }} />
                  {errors.phone && <span className="text-xs text-red-500 font-medium">{errors.phone}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(20,33,61,0.5)' }}>Subject *</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange}
                    placeholder="e.g. Admission queries for Primary" className={inputClass('subject')} style={{ color: '#14213D' }} />
                  {errors.subject && <span className="text-xs text-red-500 font-medium">{errors.subject}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(20,33,61,0.5)' }}>Your Message *</label>
                <textarea name="message" value={formData.message} onChange={handleChange}
                  rows="4" placeholder="Tell us what you would like to know..."
                  className={`${inputClass('message')} resize-none`} style={{ color: '#14213D' }} />
                {errors.message && <span className="text-xs text-red-500 font-medium">{errors.message}</span>}
              </div>

              {/* Submit Button — starts #14213D, hover lighter navy */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full sm:w-auto self-start px-6 py-3 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 focus:outline-none"
                style={{ background: '#14213D', color: '#ffffff', boxShadow: '0 4px 14px rgba(20,33,61,0.25)' }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#1e2f57'; }}
                onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#14213D'; }}
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" />Sending Message...</>
                ) : (
                  <>Send Message<Send className="w-3.5 h-3.5" /></>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
