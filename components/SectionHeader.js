import React, { useEffect, useRef, useState } from 'react';

export function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export default function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs tracking-widest text-sentinel-lime uppercase">
          {index}
        </span>
        <span className="text-sentinel-border font-mono text-xs">/</span>
        <h2 className="font-mono text-xs sm:text-sm tracking-[0.18em] text-sentinel-text uppercase font-semibold">
          {title}
        </h2>
        <div className="flex-1 h-px bg-sentinel-border ml-2" />
      </div>
      {subtitle && (
        <p className="text-sentinel-muted text-sm sm:text-base max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
