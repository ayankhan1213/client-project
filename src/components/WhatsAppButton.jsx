import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import siteConfig from '../config/siteConfig';

/* Official WhatsApp SVG icon */
const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-8 h-8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 4C12.954 4 4 12.954 4 24c0 3.674.995 7.117 2.73 10.068L4 44l10.205-2.674A19.907 19.907 0 0024 44c11.046 0 20-8.954 20-20S35.046 4 24 4z"
      fill="white"
    />
    <path
      d="M24 7.5C14.835 7.5 7.5 14.835 7.5 24c0 3.26.9 6.311 2.465 8.913l.318.534-1.352 4.938 5.079-1.329.513.301A16.44 16.44 0 0024 40.5c9.165 0 16.5-7.335 16.5-16.5S33.165 7.5 24 7.5z"
      fill="#25D366"
    />
    <path
      d="M19.03 15.5c-.4-.01-.83.003-1.228.193-.376.18-.646.433-.91.693-.52.515-.793 1.188-.808 1.875-.02.902.33 1.762.694 2.527.73 1.54 1.806 3.02 3.108 4.302 1.3 1.28 2.812 2.33 4.37 3.032.781.35 1.664.681 2.573.65.671-.023 1.35-.22 1.866-.664.26-.22.465-.494.63-.785.166-.29.285-.63.256-.966-.025-.293-.164-.568-.368-.77-.57-.576-1.224-1.08-1.87-1.557-.323-.238-.75-.245-1.067.01-.376.3-.74.613-1.105.92-.107.087-.225.11-.348.054-.482-.218-.97-.56-1.416-.926-.907-.743-1.694-1.65-2.22-2.666-.077-.147-.072-.276.025-.398.307-.382.626-.758.912-1.149.224-.307.21-.733-.032-1.033-.472-.59-.972-1.167-1.508-1.7-.226-.224-.529-.364-.843-.373l-.28-.007z"
      fill="white"
    />
  </svg>
);

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const encodedMessage = encodeURIComponent(siteConfig.whatsappMessage);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-7 right-7 z-40 flex items-center justify-end">

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.88 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.88 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative mr-4 hidden sm:block"
            style={{
              background: '#14213D',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 700,
              padding: '8px 14px',
              borderRadius: '10px',
              boxShadow: '0 4px 20px rgba(20,33,61,0.3)',
              border: '1px solid rgba(255,255,255,0.1)',
              whiteSpace: 'nowrap',
              letterSpacing: '0.02em',
            }}
          >
            💬 Chat with us on WhatsApp
            {/* Caret */}
            <div
              className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45"
              style={{
                background: '#14213D',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple Rings */}
      {isHovered && (
        <>
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ background: 'rgba(37,211,102,0.15)', zIndex: -1 }}
            initial={{ width: 64, height: 64, opacity: 0.7 }}
            animate={{ width: 100, height: 100, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ background: 'rgba(37,211,102,0.1)', zIndex: -1 }}
            initial={{ width: 64, height: 64, opacity: 0.5 }}
            animate={{ width: 120, height: 120, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
          />
        </>
      )}

      {/* WhatsApp FAB */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => { setShowTooltip(true); setIsHovered(true); }}
        onMouseLeave={() => { setShowTooltip(false); setIsHovered(false); }}
        onClick={() => {
          if (window.gtag) {
            window.gtag('event', 'whatsapp_click', { event_category: 'Engagement' });
          }
        }}
        initial={{ scale: 0, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        whileHover={{ scale: 1.12, y: -3 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.2 }}
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 24px rgba(37,211,102,0.45), 0 2px 8px rgba(0,0,0,0.15)',
          cursor: 'pointer',
          textDecoration: 'none',
          border: '2px solid rgba(255,255,255,0.2)',
          position: 'relative',
          overflow: 'visible',
        }}
        aria-label="Chat with us on WhatsApp"
      >
        {/* Subtle shine overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'linear-gradient(145deg, rgba(255,255,255,0.25) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <WhatsAppIcon />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
