'use client';

import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSceneReveal } from './use-scene-reveal';
import s from './studio.module.css';

function Compare({ before, after }: { before: ReactNode; after: ReactNode }) {
  return <dl className={s.fixCompare}>
    <div><dt>Before</dt><dd>{before}</dd></div>
    <div data-fixed="true"><dt>After</dt><dd>{after}</dd></div>
  </dl>;
}

// Outputs reproduced on 29 December 2026: Pylint 4.1.5 / 4.2.0, Pygments 2.21.1 / main.
const fixes = [
  {
    project: 'Pylint',
    text: 'Valid access to a parent class’s private attribute no longer triggers a false error.',
    status: 'Shipped in 4.2.0',
    pr: 'https://github.com/pylint-dev/pylint/pull/11901',
    before: <code>E1101: Instance of &apos;Child&apos; has no &apos;_Base__size&apos; member</code>,
    after: <code>Your code has been rated at 10.00/10</code>,
  },
  {
    project: 'Pygments',
    text: 'VHDL decimals are now highlighted as one number instead of three broken pieces.',
    status: 'Merged December 2026',
    pr: 'https://github.com/pygments/pygments/pull/3533',
    before: <span className={s.fixTokens}><b>3</b><b>.</b><b>14159</b><small>integer, punctuation, integer</small></span>,
    after: <span className={s.fixTokens}><b>3.14159</b><small>float</small></span>,
  },
];

export function OpenSource() {
  const heading = useSceneReveal<HTMLDivElement>('copy');
  const list = useSceneReveal<HTMLDivElement>('copy');
  return <section id="studio-open-source" className={s.openSource} aria-labelledby="open-source-title">
    <div ref={heading} className={s.openSourceHead}>
      <div data-motion-item className={s.sectionMarker}><span className={s.marker} /><span>Open source / merged fixes</span></div>
      <h3 data-motion-item id="open-source-title">Fixed upstream.</h3>
      <p data-motion-item>Two bugs I fixed in tools other developers use every day.</p>
    </div>
    <div ref={list} className={s.fixes}>{fixes.map(fix =>
      <article data-motion-item key={fix.project} className={s.fix}>
        <div className={s.fixStage}><Compare before={fix.before} after={fix.after} /></div>
        <h4>{fix.project}</h4>
        <p>{fix.text}</p>
        <div className={s.fixFoot}><span>{fix.status}</span><a href={fix.pr} target="_blank" rel="noreferrer" aria-label={`View the merged ${fix.project} pull request`}>Pull request <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </article>)}</div>
  </section>;
}
