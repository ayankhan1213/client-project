import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

const SafeImage = ({ src, alt, className, fallbackIcon: FallbackIcon = ImageIcon, ...props }) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div 
        className={`bg-gradient-to-br from-primary-light to-primary-dark flex flex-col items-center justify-center text-accent p-4 text-center ${className}`}
        style={{ minHeight: '100%', minWidth: '100%' }}
      >
        <FallbackIcon className="w-8 h-8 opacity-70 animate-pulse shrink-0 text-accent" />
        <span className="text-[9px] font-bold text-accent/90 uppercase tracking-widest mt-2 font-mono leading-none">
          VGS Campus Media
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
      {...props}
    />
  );
};

export default SafeImage;
