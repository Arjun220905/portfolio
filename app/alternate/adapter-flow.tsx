'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView } from 'motion/react';
import { usePrefersReducedMotion } from './use-reduced-motion';
import s from './studio.module.css';

export function AdapterFlow({ active }: { active: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: .25 });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const svg = ref.current;
    if (!svg || !inView || reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const path = svg.querySelectorAll('path')[active];
    const packets = Array.from(svg.querySelectorAll<SVGGElement>('[data-ascii-packet]'));
    const length = path.getTotalLength();
    // Sample the existing wire once, then let WAAPI move the glyphs. No render loop.
    const route = Array.from({ length: 32 }, (_, index) => {
      const point = path.getPointAtLength(index / 31 * length);
      return `translate(${point.x}px, ${point.y}px)`;
    });
    const controls = packets.map((packet, index) => animate(packet, {
      transform: route,
      opacity: [0, 1, 1, 0],
    }, { duration: 1.25, delay: .15 + index * .3, repeat: 1, ease: 'linear' }));
    const paused = new Set<typeof controls[number]>();
    const visibility = () => {
      for (const control of controls) {
        if (document.hidden && control.state === 'running') { paused.add(control); control.pause(); }
        else if (!document.hidden && paused.delete(control)) control.play();
      }
    };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      for (const control of controls) control.complete();
      for (const packet of packets) { packet.style.removeProperty('opacity'); packet.style.removeProperty('transform'); }
    };
  }, [active, inView, reduced]);

  return <svg ref={ref} viewBox="0 0 400 140" aria-hidden="true" focusable="false">
    {[50, 150, 250, 350].map((x, index) => <path key={x} d={`M${x} 0 V40 Q${x} 65 200 65 V140`} className={active === index ? s.activePath : ''}/>)}
    {['{..}', '[=>]'].map(packet => <g key={packet} className={s.asciiPacket} data-ascii-packet><text textAnchor="middle" dominantBaseline="central">{packet}</text></g>)}
  </svg>;
}
