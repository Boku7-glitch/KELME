'use client';

import React, { useEffect, useRef } from 'react';
import { PROMO_VIDEO } from '../data/content';

/** Starts downloading only when it is scrolled into view, and stops when it leaves the screen. */
export default function PromoVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} className="w-full aspect-video object-cover block bg-neutral-900" loop muted playsInline preload="none" aria-hidden="true">
      <source src={PROMO_VIDEO} type="video/mp4" />
    </video>
  );
}
