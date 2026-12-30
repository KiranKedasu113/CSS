import { useState } from 'react';
import { Code2 } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Codeo Soft Solutions',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF2F6] to-[#DDE4EE] text-[#3B475C] p-6 ${className}`}
      >
        <Code2 className="w-8 h-8 mb-3 text-[#1D4ED8]/70" aria-hidden="true" />
        <span className="text-sm font-medium text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
