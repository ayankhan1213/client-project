import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const StatCounter = ({ targetValue, label, suffix = "", duration = 1.2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(targetValue, 10);
    if (isNaN(end)) return;
    const totalMs = duration * 1000;
    const steps = 50;
    const stepTime = totalMs / steps;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, targetValue, duration]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center p-8 rounded-2xl shadow-lg text-center transition-all duration-300"
      style={{
        background: '#ffffff',
        border: '1.5px solid rgba(20,33,61,0.08)',
        boxShadow: '0 4px 20px rgba(20,33,61,0.07)',
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(20,33,61,0.15)'; e.currentTarget.style.borderColor = '#14213D'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(20,33,61,0.07)'; e.currentTarget.style.borderColor = 'rgba(20,33,61,0.08)'; }}
    >
      <span className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight" style={{ color: '#14213D' }}>
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-xs sm:text-sm font-bold uppercase tracking-widest mt-3 font-mono" style={{ color: 'rgba(20,33,61,0.45)' }}>
        {label}
      </span>
    </div>
  );
};

const Stats = () => {
  const statsList = [
    { targetValue: "25", label: "Years of Excellence", suffix: "+" },
    { targetValue: "2500", label: "Students Enrolled", suffix: "+" },
    { targetValue: "150", label: "Qualified Faculty", suffix: "+" },
    { targetValue: "98", label: "College Placements", suffix: "%" }
  ];

  return (
    <section className="py-12 relative overflow-hidden" style={{ background: '#f8fafc' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(20,33,61,0.1), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(20,33,61,0.1), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, idx) => (
            <StatCounter key={idx} targetValue={stat.targetValue} label={stat.label} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
