import React, { useState } from 'react';

export default function LazyImage({ src, alt = '', className = '', aspectClass = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) return null;

  return (
    <div className={`relative overflow-hidden bg-[#eef3f0] ${aspectClass}`}>
      {!loaded && (
        <div
          className="skeleton absolute inset-0 w-full h-full rounded-none"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
