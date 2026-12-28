import { useState } from 'react';

interface MediaFrameProps {
  src: string | null;
  alt: string;
  label: string;
  expectedPath: string;
  aspectClass?: string;
  tone?: 'light' | 'dark' | 'midnight';
  eager?: boolean;
  className?: string;
}

/**
 * Displays a verified real photograph or screenshot when supplied,
 * or renders an honest, architecturally restrained placeholder frame
 * clearly indicating which asset should be supplied later.
 */
export default function MediaFrame({
  src,
  alt,
  label,
  expectedPath,
  aspectClass = 'aspect-[16/10]',
  tone = 'light',
  eager = false,
  className = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const surfaceClasses =
    tone === 'midnight'
      ? 'bg-[#0C182D] border-[#38BDF8]/20 text-[#DCEBFA]'
      : tone === 'dark'
        ? 'bg-[#191B1F] border-white/12 text-[#E7E5DF]'
        : 'bg-[#E9E6DE] border-[#141413]/14 text-[#141413]';

  const mutedText =
    tone === 'midnight'
      ? 'text-[#7DA4C7]'
      : tone === 'dark'
        ? 'text-[#9B9A94]'
        : 'text-[#6A6861]';

  const crosshairColor =
    tone === 'midnight'
      ? 'bg-[#38BDF8]/40'
      : tone === 'dark'
        ? 'bg-white/25'
        : 'bg-[#141413]/25';

  if (src && !failed) {
    return (
      <div
        className={`relative overflow-hidden border ${surfaceClasses} ${aspectClass} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      className={`relative overflow-hidden border ${surfaceClasses} ${aspectClass} ${className}`}
    >
      {/* Subtle Architectural Corner Registration Marks */}
      <span className={`absolute top-4 left-4 w-3 h-px ${crosshairColor}`} />
      <span className={`absolute top-4 left-4 w-px h-3 ${crosshairColor}`} />
      <span className={`absolute top-4 right-4 w-3 h-px ${crosshairColor}`} />
      <span className={`absolute top-4 right-4 w-px h-3 ${crosshairColor}`} />
      <span className={`absolute bottom-4 left-4 w-3 h-px ${crosshairColor}`} />
      <span className={`absolute bottom-4 left-4 w-px h-3 ${crosshairColor}`} />
      <span className={`absolute bottom-4 right-4 w-3 h-px ${crosshairColor}`} />
      <span className={`absolute bottom-4 right-4 w-px h-3 ${crosshairColor}`} />

      {/* Center Honest Asset Specification */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-8 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
        <p className="font-serif-editorial italic text-lg sm:text-xl tracking-tight mb-2">
          {label}
        </p>
        <p className={`text-xs max-w-xs leading-relaxed ${mutedText}`}>
          Real asset frame — supply{' '}
          <span className="font-mono text-[11px]">{expectedPath}</span>
        </p>
      </div>
    </div>
  );
}
