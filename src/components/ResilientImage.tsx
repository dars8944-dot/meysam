import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'آزمون‌یار',
  fallbackIcon = 'school',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-primary-fixed/40 to-surface-container text-primary p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-3xl mb-1">{fallbackIcon}</span>
        <span className="text-label-sm font-medium text-on-surface-variant">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
