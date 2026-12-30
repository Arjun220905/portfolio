'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from './use-reduced-motion';
import type { ProjectShot } from './studio-projects';
import s from './studio.module.css';

const compact = '(max-width:700px)';

function ScreenLoop({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  // null follows the visitor's motion preference until they press the button.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const small = window.matchMedia(compact);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && playing) {
        if (!video.getAttribute('src')) video.src = `/work/${src}${small.matches ? '-m' : ''}.mp4`;
        void video.play().catch(() => setChoice(false));
      } else video.pause();
    }, { threshold: .25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [playing, src]);

  return <>
    <picture className={s.screenPoster}>
      <source media={compact} srcSet={`/work/${src}-m.webp`} />
      <img src={`/work/${src}.webp`} alt={alt} loading="lazy" decoding="async" />
    </picture>
    <video ref={ref} className={s.screenVideo} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    <button type="button" className={s.screenToggle} onClick={() => setChoice(!playing)} aria-label={playing ? 'Pause the Trace demo' : 'Play the Trace demo'}>
      {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
    </button>
  </>;
}

function Still({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <picture className={className}>
    <source media={compact} srcSet={`/work/${src}-m.webp`} />
    <img src={`/work/${src}.webp`} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  </picture>;
}

export function ProjectScreen({ shot, priority }: { shot: ProjectShot; priority?: boolean }) {
  return <figure className={s.screenStudy}>
    <div className={s.screenFrame} style={{ '--ratio': shot.ratio ?? '4/3' } as CSSProperties}>
      {shot.video ? <ScreenLoop src={shot.src} alt={shot.alt} />
        : shot.dark ? <><Still src={shot.src} alt={shot.alt} className={s.onLight} /><Still src={`${shot.src}-dark`} alt={shot.alt} className={s.onDark} /></>
          : <Still src={shot.src} alt={shot.alt} priority={priority} />}
    </div>
  </figure>;
}
