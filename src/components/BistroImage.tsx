import { useEffect, useState } from 'react';

interface BistroImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export function BistroImage({ src, fallbackSrc, alt, className = '' }: BistroImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailedAll(false);
  }, [src]);

  if (failedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-container text-on-surface-variant p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-primary mb-1" aria-hidden="true">
          restaurant
        </span>
        <span className="font-label text-label-sm">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailedAll(true);
        }
      }}
    />
  );
}
