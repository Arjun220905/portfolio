'use client';

import { useEffect, useState } from 'react';
import s from './work.module.css';

/* The update rule and thresholds match backend/app/trust_score/scorer.py. */
const start = 70;
const bands = [
  { name: 'Approve', from: 75, to: 100 },
  { name: 'Delay', from: 55, to: 75 },
  { name: 'Verify', from: 30, to: 55 },
  { name: 'Block', from: 0, to: 30 },
];
const update = (score: number, fraud: number) => Math.round((.75 * score + .25 * 100 * (1 - fraud)) * 100) / 100;
const actionFor = (score: number) => bands.find(band => score >= band.from)!.name;
const visible = 12;

function TrustDemo() {
  const [scores, setScores] = useState([start]);
  const score = scores[scores.length - 1];
  const shown = scores.slice(-visible);
  const x = (index: number) => index / (visible - 1) * 100;
  const add = (fraud: number) => setScores(all => [...all, update(all[all.length - 1], fraud)]);
  return <div className={s.demo}>
    <div className={s.demoHead}>
      <p className={s.score} aria-live="polite"><strong>{Math.round(score)}</strong><span>{actionFor(score)}</span></p>
      <div className={s.demoButtons}>
        <button type="button" onClick={() => add(.95)}>Suspicious activity</button>
        <button type="button" onClick={() => add(.05)}>Normal activity</button>
        <button type="button" className={s.quiet} onClick={() => setScores([start])} disabled={scores.length === 1}>Start again</button>
      </div>
    </div>
    <div className={s.chart} aria-hidden="true">
      {bands.map(band => <div key={band.name} className={s.band} data-active={actionFor(score) === band.name} style={{ height: `${band.to - band.from}%` }}><span>{band.name}</span></div>)}
      <div className={s.plot}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={shown.map((value, i) => `${x(i)},${100 - value}`).join(' ')} vectorEffect="non-scaling-stroke"/></svg>
        {shown.map((value, i) => <i key={scores.length - shown.length + i} data-last={i === shown.length - 1} style={{ left: `${x(i)}%`, top: `${100 - value}%` }}/>)}
      </div>
    </div>
  </div>;
}

type Piece = { answer: number; text: string };
type Arrived = Piece & { dropped: boolean };
const first = ['The launch', 'moved to', 'Friday,', 'because', 'the security', 'review', 'found two', 'open issues', 'that need', 'a fix first.'];
const second = ['Sure.', 'Priya owns', 'both fixes', 'and expects', 'to finish', 'tomorrow.'];
const pieces = (answer: number, words: string[]) => words.map(text => ({ answer, text }));

function InterruptDemo() {
  const [current, setCurrent] = useState(1);
  const [queue, setQueue] = useState<Piece[]>([]);
  const [arrived, setArrived] = useState<Arrived[]>([]);
  useEffect(() => {
    if (!queue.length) return;
    const timer = window.setTimeout(() => {
      const [next, ...rest] = queue;
      setArrived(all => [...all, { ...next, dropped: next.answer < current }]);
      setQueue(rest);
    }, 420);
    return () => window.clearTimeout(timer);
  }, [queue, current]);
  const talking = queue.length > 0;
  const canInterrupt = talking && current === 1 && arrived.length > 0;
  const ask = () => { setCurrent(1); setArrived([]); setQueue(pieces(1, first)); };
  // The framework doesn't stop instantly, so a few late pieces of the old answer still arrive.
  const interrupt = () => { setCurrent(2); setQueue(late => [...late.slice(0, 3), ...pieces(2, second)]); };
  const spoken = arrived.filter(piece => !piece.dropped);
  return <div className={s.demo}>
    <div className={s.demoHead}>
      <p className={s.question}>{current === 1 ? '“When do we launch?”' : '“Wait, who is fixing it?”'}</p>
      <div className={s.demoButtons}>
        <button type="button" onClick={ask} disabled={talking}>{arrived.length ? 'Ask again' : 'Ask the agent'}</button>
        <button type="button" onClick={interrupt} disabled={!canInterrupt}>Interrupt</button>
      </div>
    </div>
    <div className={s.lanes}>
      <div><h3>What the framework sends</h3><p className={s.pieces}>{arrived.length ? arrived.map((piece, i) => <span key={i} data-dropped={piece.dropped}>{piece.text}{piece.dropped && <span className={s.srOnly}> (dropped)</span>}</span>) : <em>Ask, then interrupt halfway through.</em>}</p></div>
      <div><h3>What people hear</h3><p className={s.heard}>{[1, 2].map(answer => { const words = spoken.filter(piece => piece.answer === answer); return words.length ? <span key={answer}>{words.map(piece => piece.text).join(' ')}{answer === 1 && current === 2 && ' …'}</span> : null; })}</p></div>
    </div>
  </div>;
}

const copy = {
  trust: { title: 'Try the score', text: 'This uses the same formula as the project. A new wallet starts at 70. See how many bad signs it takes to get blocked, and how long it takes to recover.' },
  interrupt: { title: 'Try interrupting it', text: 'Each interruption starts a new answer. Late pieces of the old one still arrive, but the adapter drops them, so nobody hears them.' },
};

export function Demo({ kind }: { kind: 'interrupt' | 'trust' }) {
  return <section className={s.section} aria-labelledby="demo">
    <div><h2 id="demo">{copy[kind].title}</h2><p className={s.demoText}>{copy[kind].text}</p></div>
    {kind === 'trust' ? <TrustDemo/> : <InterruptDemo/>}
  </section>;
}
