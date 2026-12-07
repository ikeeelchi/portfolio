import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(src);
  const [hasFailedAll, setHasFailedAll] = useState<boolean>(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasFailedAll(true);
    }
  };

  if (hasFailedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#141518] via-[#050608] to-[#1E2024] flex items-center justify-center border border-[#2E3034] ${className}`}
      >
        <span className="font-headline text-label-md uppercase tracking-widest text-[#A8A9AD]">
          IKEE
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
