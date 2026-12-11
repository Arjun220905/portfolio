'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView, type AnimationPlaybackControls } from 'motion/react';
import { usePrefersReducedMotion } from './use-reduced-motion';

const ease = [.22, 1, .36, 1] as const;
type Scene = 'rise' | 'hero' | 'project' | 'object' | 'copy';

// Visible HTML is the default; entrances are a progressive enhancement.
export function useSceneReveal<T extends HTMLElement>(scene: Scene = 'rise') {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: .08 });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = ref.current;
    const focusScope = root?.closest('article') ?? root;
    if (!root || !focusScope || reduced || !inView || focusScope.contains(document.activeElement)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const compact = window.matchMedia('(max-width:700px), (pointer:coarse)').matches;
    const controls: AnimationPlaybackControls[] = [];
    const touched = new Set<HTMLElement>();
    let disposed = false;
    const find = (selector: string) => {
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(selector));
      if (root.matches(selector)) nodes.unshift(root);
      return nodes;
    };
    const run = (nodes: HTMLElement[], from: string, delay = 0, step = .065, duration = .6, fade = true) => {
      nodes.forEach((node, index) => {
        if (node.contains(document.activeElement)) return;
        touched.add(node);
        const control = animate(node, {
          opacity: [fade ? 0 : 1, 1],
          transform: [from, 'translateY(0px) scale(1) rotate(0deg)'],
        }, { duration, delay: delay + index * step, ease });
        controls.push(control);
        void control.then(() => {
          if (!disposed) { node.style.removeProperty('opacity'); node.style.removeProperty('transform'); }
        });
      });
    };

    if (scene === 'hero') {
      run(find('[data-motion-line]'), 'translateY(112%)', 0, .065, .55, false);
      run(find('[data-motion-follow]'), 'translateY(24px)', .15, .07, .55);
      run(find('[data-motion-panel]'), compact ? 'translateY(24px)' : 'translateY(32px) scale(.92)', .05, 0, .7);
    } else if (scene === 'project') {
      run(find('[data-motion-panel]'), compact ? 'translateY(0px)' : 'translateY(0px) scale(1.045)', 0, 0, .65, false);
      for (const cover of find('[data-motion-cover]')) {
        touched.add(cover);
        controls.push(animate(cover, {
          transform: compact ? ['scaleY(1)', 'scaleY(0)'] : ['scaleX(1)', 'scaleX(0)'],
        }, { duration: compact ? .5 : .65, ease }));
      }
    } else if (scene === 'object') {
      run(find('[data-motion-panel]'), compact ? 'translateY(32px)' : 'translateY(52px) scale(.94)', 0, 0, .65);
    } else if (scene === 'copy') {
      run(find('[data-motion-item]'), `translateY(${compact ? 16 : 30}px)`, .12, .055, .55);
    } else {
      const items = find('[data-motion-item]');
      run(items.length ? items : [root], `translateY(${compact ? 18 : 32}px)`);
    }

    // Keyboard focus and interrupted scrolls always resolve to readable content.
    const finish = () => {
      disposed = true;
      for (const control of controls) control.complete();
      for (const node of touched) { node.style.removeProperty('opacity'); node.style.removeProperty('transform'); }
    };
    focusScope.addEventListener('focusin', finish);
    return () => { finish(); focusScope.removeEventListener('focusin', finish); };
  }, [inView, reduced, scene]);

  return ref;
}
