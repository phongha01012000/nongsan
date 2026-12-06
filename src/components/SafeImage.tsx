import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'eager',
  fetchPriority,
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-secondary-container via-light-surface-container to-light-surface-dim dark:from-dark-secondary-container dark:via-dark-surface-container dark:to-dark-surface-dim text-light-primary dark:text-dark-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl opacity-80" aria-hidden="true">
          eco
        </span>
        <span className="font-label text-label-sm opacity-90 line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
