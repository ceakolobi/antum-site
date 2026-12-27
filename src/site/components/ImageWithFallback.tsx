import React, { useState } from 'react';

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  prioridade = false,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  prioridade?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 p-6 text-center ${className}`}
      >
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{fallbackTitle || alt}</span>
        <span className="text-xs text-slate-400 mt-1">Antum Tecnologia</span>
      </div>
    );
  }

  return (
    <img src={src} alt={alt} loading={prioridade ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={className} />
  );
}
