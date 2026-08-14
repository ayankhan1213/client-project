import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Sparkles, BookOpen, Quote, User } from 'lucide-react';
import siteConfig from '../config/siteConfig';
import Modal from './Modal';
import SafeImage from './SafeImage';

const About = () => {
  const [isPrincipalModalOpen, setIsPrincipalModalOpen] = useState(false);

  const coreValues = [
    {
      icon: <Target className="w-5 h-5" style={{ color: '#ffffff' }} />,
      title: "Our Mission",
      text: "To deliver rigorous, inclusive learning that stimulates academic achievement, technological literacy, and artistic creativity in every child."
    },
    {
      icon: <Eye className="w-5 h-5" style={{ color: '#ffffff' }} />,
      title: "Our Vision",
      text: "To be a leading center of educational excellence, graduating compassionate, critical thinkers equipped to impact global societies."
    },
    {
      icon: <Sparkles className="w-5 h-5" style={{ color: '#ffffff' }} />,
      title: "Core Values",
      text: "Integrity, Empathy, Intellectual Curiosity, Collaborative Spirit, and Civic Responsibility guide our community's steps."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-80 h-80 dot-grid opacity-5 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 dot-grid opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full font-mono"
            style={{ background: 'rgba(20,33,61,0.07)', color: '#14213D' }}
          >
            Learn About Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight" style={{ color: '#14213D' }}>
            Nurturing Young Minds For Over Two Decades
          </h2>
          <div className="w-16 h-1 rounded mt-1" style={{ background: '#14213D' }} />
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed mt-2" style={{ color: 'rgba(20,33,61,0.55)' }}>
            Founded in {siteConfig.establishmentYear}, {siteConfig.schoolName} combines classical pedagogy with advanced science, robotics, and creative arts to build a robust foundation for youth.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Mission, Vision, Values */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-2xl font-bold font-display" style={{ color: '#14213D' }}>Our Institutional Pillars</h3>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(20,33,61,0.55)' }}>
              We believe education is more than memorization. Our curriculum fosters independent investigation, critical analysis, and real-world implementation. Through structured clubs, community work, and laboratory experimentation, we shape well-rounded individuals.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              {coreValues.map((val, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl flex flex-col gap-3 transition-shadow"
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid rgba(20,33,61,0.08)',
                    boxShadow: '0 2px 12px rgba(20,33,61,0.06)',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md shrink-0"
                    style={{ background: '#14213D' }}
                  >
                    {val.icon}
                  </div>
                  <h4 className="font-bold text-base font-display" style={{ color: '#14213D' }}>{val.title}</h4>
                  <p className="text-xs leading-relaxed font-light" style={{ color: 'rgba(20,33,61,0.55)' }}>{val.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Principal's Card */}
          <div
            className="lg:col-span-5 rounded-3xl p-8 shadow-xl relative overflow-hidden"
            style={{ background: '#14213D', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="absolute top-0 right-0 opacity-5 pointer-events-none translate-x-12 -translate-y-12">
              <Quote className="w-64 h-64 text-white" />
            </div>

            <div className="flex flex-col gap-6 relative z-10">

              {/* Profile Headshot */}
              <div className="flex items-center gap-4 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <SafeImage
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150"
                  alt="Dr. Sarah Rehman - Vission Grammar School Principal"
                  className="w-16 h-16 rounded-2xl object-cover shadow-md shrink-0"
                  style={{ border: '2px solid rgba(255,255,255,0.2)' }}
                  fallbackIcon={User}
                />
                <div className="flex flex-col">
                  <h4 className="font-bold font-display text-lg leading-tight text-white">Dr. Sarah Rehman</h4>
                  <p className="text-xs font-semibold tracking-wider font-mono" style={{ color: 'rgba(255,255,255,0.5)' }}>School Principal</p>
                </div>
              </div>

              {/* Quote */}
              <div className="flex flex-col gap-3 font-light text-sm leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.75)' }}>
                <p>
                  "Welcome to Vission Grammar School. Our duty is not just to prepare children for examinations, but to arm them with the integrity, curiosity, and leadership capacity required to lead meaningful lives."
                </p>
              </div>

              {/* Read More Button — white bg, navy text, hover = slight opacity */}
              <button
                onClick={() => setIsPrincipalModalOpen(true)}
                className="self-start mt-2 px-6 py-2.5 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer focus:outline-none"
                style={{ background: '#ffffff', color: '#14213D' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.88)'}
                onMouseLeave={e => e.currentTarget.style.background = '#ffffff'}
              >
                Read Message
              </button>

            </div>
          </div>

        </div>

      </div>

      {/* Principal Modal */}
      <Modal
        isOpen={isPrincipalModalOpen}
        onClose={() => setIsPrincipalModalOpen(false)}
        title="Welcome Address from the Principal"
        size="lg"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl" style={{ background: '#f8fafc', border: '1px solid rgba(20,33,61,0.07)' }}>
            <SafeImage
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200"
              alt="Dr. Sarah Rehman"
              className="w-20 h-20 rounded-2xl object-cover shadow-md shrink-0"
              style={{ border: '2px solid rgba(20,33,61,0.1)' }}
              fallbackIcon={User}
            />
            <div className="text-center sm:text-left">
              <h4 className="font-bold text-lg" style={{ color: '#14213D' }}>Dr. Sarah Rehman</h4>
              <p className="text-xs font-bold uppercase tracking-wider font-mono leading-none mt-1" style={{ color: 'rgba(20,33,61,0.45)' }}>Principal, Vission Grammar School</p>
              <p className="text-xs font-medium mt-1" style={{ color: 'rgba(20,33,61,0.4)' }}>Ph.D. in Education Management (Stanford University)</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(20,33,61,0.7)' }}>
            <p className="font-semibold" style={{ color: '#14213D' }}>Dear Parents, Students, and Guests,</p>
            <p>It is my distinct privilege to welcome you to Vission Grammar School. Since our founding in 2001, we have dedicated ourselves to building an educational environment where academic brilliance walks hand-in-hand with moral and character integrity.</p>
            <p>We believe that every child is born with an innate curiosity about the world around them. Our responsibility as educators is not to extinguish that flame with rigid memorization, but to fuel it by encouraging critical thinking, hands-on scientific analysis, collaborative research, and artistic expression.</p>
            <p>At VGS, we are proud of our state-of-the-art facilities, our dedicated faculty, and our rich extracurricular programs. But above all, we are proud of our students—whose achievements in university placements, science exhibitions, and athletic championships reflect their hard work and our collective commitment.</p>
            <p>I encourage you to explore our website to understand our curriculum, read our admission criteria, and learn more about our student life. We look forward to welcoming you into our growing family.</p>
            <div className="pt-4 flex flex-col gap-1" style={{ borderTop: '1px solid rgba(20,33,61,0.08)', color: 'rgba(20,33,61,0.5)' }}>
              <p className="font-bold" style={{ color: '#14213D' }}>Warmest regards,</p>
              <p className="font-semibold" style={{ color: '#14213D' }}>Dr. Sarah Rehman</p>
              <p>Principal, Vission Grammar School</p>
            </div>
          </div>
        </div>
      </Modal>

    </section>
  );
};

export default About;
