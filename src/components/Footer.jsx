import React, { useState } from 'react';
import { ArrowUp, Send, Check } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import Modal from './Modal';
import { useNotification } from '../context/NotificationContext';

// Custom inline SVG icons matching Lucide paths for build compatibility
const Facebook = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Instagram = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Youtube = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);


const Footer = ({ onOpenApply }) => {
  const { showToast } = useNotification();
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      showToast("Please enter your email address.", "error");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newsletterEmail.trim())) {
      showToast("Please enter a valid email address.", "error");
      return;
    }

    setNewsletterSubscribed(true);
    showToast("Thank you for subscribing to VGS newsletter!", "success");
    setNewsletterEmail('');
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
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

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <footer className="pt-16 pb-8 relative" style={{ background: '#14213D', color: 'rgba(255,255,255,0.6)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Socials (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl font-extrabold flex items-center justify-center text-lg shadow-md font-display"
                style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.15)' }}>
                {siteConfig.shortName}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base leading-tight tracking-wide font-display text-white">
                  {siteConfig.schoolName}
                </span>
                <span className="text-[9px] font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Grammar Education
                </span>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Educating future leaders, innovators, and citizens since 2001. We combine top-tier Cambridge and national boards to deliver balanced child growth.
            </p>

            {/* Social Handles */}
            <div className="flex gap-3 mt-2">
              {[{href: siteConfig.socialLinks.facebook, icon: <Facebook className="w-4 h-4" />, label: 'Facebook'},
                {href: siteConfig.socialLinks.twitter, icon: <Twitter className="w-4 h-4" />, label: 'Twitter'},
                {href: siteConfig.socialLinks.instagram, icon: <Instagram className="w-4 h-4" />, label: 'Instagram'},
                {href: siteConfig.socialLinks.linkedin, icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn'},
                {href: siteConfig.socialLinks.youtube, icon: <Youtube className="w-4 h-4" />, label: 'YouTube'},
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all focus:outline-none cursor-pointer"
                  style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}
                  aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Col 2: Academics Links (2 Cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-display">Academics</h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {['Early Childhood','Primary School','Middle School','Secondary Education','College Placement'].map(item => (
                <a key={item} href="#academics" onClick={(e) => handleScrollToSection(e, 'academics')}
                  className="transition-colors focus:outline-none"
                  onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>{item}</a>
              ))}
            </div>
          </div>

          {/* Col 3: Admissions & Links (2.5 Cols) */}
          <div className="lg:col-span-2.5 flex flex-col gap-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-display">Enrollment</h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
              <a href="#admissions" onClick={(e) => handleScrollToSection(e, 'admissions')} className="transition-colors focus:outline-none"
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>Admissions Criteria</a>
              <a href="#admissions" onClick={(e) => handleScrollToSection(e, 'admissions')} className="transition-colors focus:outline-none"
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>Important Dates</a>
              <a href="#admissions" onClick={(e) => handleScrollToSection(e, 'admissions')} className="transition-colors focus:outline-none"
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>Fee Schedules</a>
              <button onClick={onOpenApply} className="text-left transition-colors focus:outline-none cursor-pointer"
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>Online Registration</button>
              <a href="#contact" onClick={(e) => handleScrollToSection(e, 'contact')} className="transition-colors focus:outline-none"
                onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>Campus Support</a>
            </div>
          </div>

          {/* Col 4: Newsletter Sign-up (3.5 Cols) */}
          <div className="lg:col-span-3.5 flex flex-col gap-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider font-display">VGS Newsletter</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Subscribe to receive updates on admissions, schedule delays, holiday logs, and curriculum updates.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full mt-1">
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                disabled={newsletterSubscribed}
                className="flex-1 px-3.5 py-2 rounded-xl text-xs text-white focus:outline-none disabled:opacity-50"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', caretColor: '#ffffff' }}
              />
              <button
                type="submit"
                disabled={newsletterSubscribed}
                className="p-2 rounded-xl flex items-center justify-center transition-colors cursor-pointer focus:outline-none shrink-0"
                style={{ background: newsletterSubscribed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.2)' }}
                onMouseEnter={e => { if (!newsletterSubscribed) e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; }}
                onMouseLeave={e => { if (!newsletterSubscribed) e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
                aria-label="Subscribe"
              >
                {newsletterSubscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Credits Line */}
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)' }}>
          <p>© {new Date().getFullYear()} {siteConfig.schoolName}. All rights reserved.</p>
          <div className="flex gap-4">
            <button onClick={(e) => { e.preventDefault(); setIsPrivacyOpen(true); }}
              className="transition-colors focus:outline-none cursor-pointer"
              onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>Privacy Policy</button>
            <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
            <button onClick={(e) => { e.preventDefault(); setIsTermsOpen(true); }}
              className="transition-colors focus:outline-none cursor-pointer"
              onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>Terms & Conditions</button>
          </div>
          <button
            onClick={handleScrollToTop}
            className="p-2 rounded-full transition-all focus:outline-none cursor-pointer"
            style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.05)' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
            aria-label="Scroll back to top of the page"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Legal Privacy Policy Modal */}
      <Modal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        title="Privacy Policy | VGS"
        size="lg"
      >
        <div className="flex flex-col gap-4 text-slate-600 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-slate-800">Effective Date: August 14, 2026</p>
          <p>
            Vission Grammar School (VGS) respects your privacy and is committed to protecting the personal data of our applicants, parents, and website users.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">1. Information We Collect</h4>
          <p>
            During online registrations or message inquiries, we collect basic identifiers including Student Name, Parent Name, email address, telephone contact details, academic certifications, and previous school logs.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">2. How We Use Information</h4>
          <p>
            We process application details purely to evaluate admission criteria, schedule entry exams, answer inquiries, and distribute administrative newsletters. We do NOT share or sell parent records to external marketing databases.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">3. Local Storage & Security</h4>
          <p>
            Admissions and query files submitted on this demonstration website are stored locally in your browser's `localStorage` to showcase application flow. No data is sent to a real remote server.
          </p>
        </div>
      </Modal>

      {/* Legal Terms of Service Modal */}
      <Modal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        title="Terms & Conditions | VGS"
        size="lg"
      >
        <div className="flex flex-col gap-4 text-slate-600 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-slate-800">Last Updated: August 14, 2026</p>
          <p>
            Welcome to the official online portal of Vission Grammar School. By accessing or using our website, you agree to comply with the terms set forth below.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">1. Accuracy of Applications</h4>
          <p>
            Parents submitting the multi-step admission form represent that all information regarding child age, birth credentials, academic grades, and medical remarks are true and unaltered. False declarations may result in cancellation of enrollment.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">2. Assessment Schedules</h4>
          <p>
            Generating an online reference tracking ID does not guarantee student placement. Candidates must clear diagnostic entry tests and parent leadership interviews to be formally selected.
          </p>
          <h4 className="font-bold text-slate-800 mt-2 text-sm uppercase tracking-wider font-mono">3. Fee Clearance Policies</h4>
          <p>
            Once candidate selection is declared, security deposits and first installment tuition challans must be cleared within specified deadline dates to block class seats. Late deposits may waive candidate prioritization.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default Footer;
