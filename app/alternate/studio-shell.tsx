'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'motion/react';
import { ArrowUp, ArrowUpRight, Moon, Plus, Sun, X } from 'lucide-react';
import { usePrefersReducedMotion } from './use-reduced-motion';
import s from './studio.module.css';

const ease = [.22, 1, .36, 1] as const;
const navLinks = [['Work', '/#studio-work'], ['About', '/#studio-about'], ['Outside the build', '/#studio-outside'], ['Writing', '/#studio-writing']];
const social = [['GitHub', 'https://github.com/Arjun220905'], ['LinkedIn', 'https://www.linkedin.com/in/arjun-manivannan/'], ['X', 'https://x.com/arjunsh1ps']];

export function RollingLabel({ children }: { children: string }) {
  return <span className={s.rollingLabel}><span>{children}</span><span aria-hidden="true">{children}</span></span>;
}

// On the homepage, plain hashes keep in-page scrolling. Elsewhere they lead back to it.
export function Navigation({ home = false }: { home?: boolean }) {
  const links = navLinks.map(([label, href]) => [label, home ? href.slice(1) : href]);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = usePrefersReducedMotion();
  const [menu, setMenu] = useState(false);
  const close = () => { dialog.current?.close(); setMenu(false); };
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [menu]);
  useEffect(() => {
    const node = dialog.current;
    if (!menu || reduced || !node) return;
    const rows = Array.from(node.querySelectorAll<HTMLAnchorElement>('nav a'));
    const controls = animate(rows, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }, { duration: .45, delay: stagger(.06), ease });
    const finish = () => { controls.complete(); for (const row of rows) { row.style.removeProperty('opacity'); row.style.removeProperty('transform'); } };
    node.addEventListener('focusin', finish);
    return () => { finish(); node.removeEventListener('focusin', finish); };
  }, [menu, reduced]);
  return <>
    <header className={s.header}>
      <a href={home ? '#studio-top' : '/'} className={s.wordmark}>Arjun Manivannan<span>Developer & explainer</span></a>
      <nav aria-label="Primary navigation" className={s.desktopNav}>{links.map(([label, href]) => <a key={label} href={href}><RollingLabel>{label}</RollingLabel></a>)}</nav>
      <div className={s.navActions}><button className={s.round} aria-label="Toggle light and dark mode" onClick={() => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('arjun-portfolio-theme', t); } catch {} }}><Sun className={s.sun} size={18} /><Moon className={s.moon} size={18} /></button><button className={s.menuButton} aria-haspopup="dialog" aria-expanded={menu} onClick={() => { dialog.current?.showModal(); setMenu(true); }}>Index <Plus size={18} /></button></div>
    </header>
    <dialog ref={dialog} className={s.menu} onCancel={() => setMenu(false)} onClose={() => setMenu(false)} aria-label="Portfolio index">
      <div className={s.menuTop}><span>Arjun Manivannan / Index</span><button className={s.round} onClick={close} aria-label="Close navigation"><X /></button></div>
      <nav>{links.map(([label, href], i) => <a href={href} onClick={close} key={label}><span>0{i + 1}</span>{label}<ArrowUpRight /></a>)}</nav>
      <div className={s.menuBottom}><span>Backend systems. Human explanations.</span></div>
    </dialog>
  </>;
}

export function Footer() {
  return <footer className={s.footer}><div className={s.footerTop}><span>Have something interesting in mind?</span><a href="#studio-top">Back to top <ArrowUp size={16}/></a></div><a className={s.footerHeadline} href="https://www.linkedin.com/in/arjun-manivannan/" target="_blank" rel="noreferrer"><span>Let&apos;s talk.</span><ArrowUpRight/></a><div className={s.footerBottom}><span>Arjun Manivannan / Building & explaining</span><div>{social.map(([name, href]) => <a href={href} key={name} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={14}/></a>)}</div><span>© 2026</span></div></footer>;
}
