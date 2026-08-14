import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import siteConfig from '../config/siteConfig';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'done'

  useEffect(() => {
    const duration = 1800;
    const intervalTime = 25;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setPhase('done');
          setTimeout(() => {
            onComplete();
          }, 500);
          return 100;
        }
        return Math.floor(next);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // SVG circle params
  const size = 120;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: '#14213D' }}
    >
      {/* Animated radial glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative flex flex-col items-center gap-8">
        {/* Circular Progress Ring */}
        <div className="relative flex items-center justify-center">
          {/* Outer pulsing ring */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: size + 30,
              height: size + 30,
              borderColor: 'rgba(255,255,255,0.08)',
            }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* SVG Progress Arc */}
          <svg
            width={size}
            height={size}
            className="relative z-10"
            style={{ transform: 'rotate(-90deg)' }}
          >
            {/* Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={strokeWidth}
            />
            {/* Progress arc */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="white"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 0.03s linear' }}
            />
          </svg>

          {/* Center Brand Initial */}
          <motion.div
            className="absolute flex items-center justify-center rounded-full font-extrabold font-display tracking-widest"
            style={{
              width: size - strokeWidth * 2 - 16,
              height: size - strokeWidth * 2 - 16,
              background: 'rgba(255,255,255,0.06)',
              color: '#ffffff',
              fontSize: '1.6rem',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
            animate={{
              boxShadow: [
                '0 0 0px rgba(255,255,255,0)',
                '0 0 20px rgba(255,255,255,0.1)',
                '0 0 0px rgba(255,255,255,0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {siteConfig.shortName}
          </motion.div>
        </div>

        {/* School Name + Tagline */}
        <motion.div
          className="flex flex-col items-center gap-2 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2
            className="font-bold tracking-widest uppercase font-display"
            style={{ color: '#ffffff', fontSize: '1rem', letterSpacing: '0.2em' }}
          >
            {siteConfig.schoolName}
          </h2>
          <p
            className="font-semibold tracking-widest uppercase font-mono"
            style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.6rem', letterSpacing: '0.25em' }}
          >
            Integrity • Learning • Leadership
          </p>
        </motion.div>

        {/* Progress Bar + Counter */}
        <div className="flex flex-col items-center gap-3 w-56">
          {/* Slim progress bar */}
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: '2px', background: 'rgba(255,255,255,0.1)' }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, rgba(255,255,255,0.5), #ffffff)',
                transition: 'width 0.03s linear',
                boxShadow: '0 0 8px rgba(255,255,255,0.6)',
              }}
            />
          </div>

          {/* Percentage counter only */}
          <motion.span
            className="font-mono font-bold"
            style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem', letterSpacing: '0.25em' }}
          >
            {progress}%
          </motion.span>
        </div>
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: i % 2 === 0 ? 4 : 3,
            height: i % 2 === 0 ? 4 : 3,
            background: 'rgba(255,255,255,0.2)',
            left: `${15 + i * 14}%`,
            bottom: `${20 + (i % 3) * 10}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
};

export default Preloader;
