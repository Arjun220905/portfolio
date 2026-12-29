'use client';

import { usePrefersReducedMotion } from './use-reduced-motion';

import { useRef, type ReactNode } from 'react';
import { motion, MotionConfig, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { interests } from './content';
import { studioProjects as projects } from './studio-projects';
import { ProjectStudy } from './studio-project-study';
import { Footer, Navigation, RollingLabel } from './studio-shell';
import { CinemaFrame, CompactDisc, KnightPuzzle } from './studio-interests';
import { studioArticles } from './studio-writing';
import { InceptionTop } from './inception-top';
import { HeroAtmosphere } from './hero-atmosphere';
import { useSceneReveal } from './use-scene-reveal';
import s from './studio.module.css';

function Entrance({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useSceneReveal<HTMLDivElement>();
  return <div ref={ref} className={className}>{children}</div>;
}

function Hero() {
  const ref = useSceneReveal<HTMLElement>('hero');
  return <section ref={ref} id="studio-top" className={s.hero}>
    <HeroAtmosphere/>
    <div className={s.heroOverline}><span><span className={s.statusDot} /> AI agent automation × backend systems</span></div>
    <div className={s.heroStage}>
      <div className={s.heroStatement}><h1>{['Building things.', 'Making sense', 'of them.'].map(line => <span className={s.lineMask} key={line}><span data-motion-line>{line}</span></span>)}</h1><a data-motion-follow className={s.textLink} href="#studio-work"><RollingLabel>Explore the work</RollingLabel><ArrowDown size={18}/></a></div>
      <div className={s.sculptureWrap}><div data-motion-panel><InceptionTop /></div></div>
      <div data-motion-follow className={s.heroAside}><span className={s.smallLabel}>A little context</span><p>I build backend tools and explain how to use them, so a good idea can become a working integration.</p><a href="https://www.linkedin.com/in/arjun-manivannan/" target="_blank" rel="noreferrer" className={s.circleLink} aria-label="Connect with Arjun on LinkedIn"><ArrowUpRight /></a></div>
    </div>
    <div className={s.heroBottom}><span>Systems that work. Stories that make sense.</span><a href="#studio-work">Scroll to explore <ArrowDown size={14} /></a></div>
  </section>;
}

function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / total * .8, index / total * .8 + .2], [.6, 1]);
  const reduced = usePrefersReducedMotion();
  return <motion.span aria-hidden="true" style={{ opacity: reduced ? 1 : opacity }}>{word} </motion.span>;
}

function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const text = 'I like working across the technical work and the explanation around it.';
  const words = text.split(' ');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start .85', 'end .7'] });
  return <section className={s.manifesto} ref={ref}><div className={s.sectionMarker}><span className={s.marker}/><span>The through line</span></div><p><span className={s.srOnly}>{text}</span>{words.map((word, i) => <Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress} />)}</p><div className={s.manifestoFoot}><span>Build systems</span><Plus size={18}/><span>Explain systems</span><Plus size={18}/><span>Follow curiosity</span></div></section>;
}

function Project({ index }: { index: number }) {
  const visual = useSceneReveal<HTMLDivElement>('project');
  const copy = useSceneReveal<HTMLDivElement>('copy');
  const p = projects[index];
  return <article className={s.project} id={`studio-project-${index}`}><div ref={copy} className={s.projectCopy}><span data-motion-item className={s.projectCategory}>{p.category}</span><h3 data-motion-item>{p.title}</h3><p data-motion-item>{p.text}</p><span data-motion-item className={s.projectStack}>{p.stack}</span>{'page' in p && <a data-motion-item className={s.projectLink} href={p.page}><RollingLabel>Read the case study</RollingLabel><ArrowUpRight size={20}/></a>}<a data-motion-item className={s.projectLink} href={p.href} target="_blank" rel="noreferrer"><RollingLabel>{('page' in p ? null : p.linkLabel) || 'View source'}</RollingLabel><ArrowUpRight size={20}/></a><span data-motion-item className={s.projectSignal}>{p.signal}</span></div><div ref={visual} data-motion-panel className={s.projectVisual} data-study={p.study}><span data-motion-cover className={s.projectCover} aria-hidden="true"/><span className={s.visualIndex}>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><div className={s.studyMotion}><ProjectStudy index={p.study}/></div></div></article>;
}

function OpenSourceContribution() {
  return <section id="studio-open-source" className={s.openSource} aria-labelledby="pylint-contribution">
    <div className={s.sectionMarker}><span className={s.marker}/><span>Open source / Python tooling</span></div>
    <div className={s.openSourceCopy}>
      <h3 id="pylint-contribution">Pylint: fixing a false positive</h3>
      <p>I fixed a false <code>no-member</code> warning when a subclass accesses a valid inherited, name-mangled attribute. The fix shipped in stable Pylint 4.2.0.</p>
      <div className={s.openSourceLinks}>
        <a href="https://github.com/pylint-dev/pylint/pull/11901" target="_blank" rel="noreferrer">Merged PR #11901 <ArrowUpRight aria-hidden="true" size={15}/></a>
        <a href="https://github.com/pylint-dev/pylint/releases/tag/v4.2.0" target="_blank" rel="noreferrer">Pylint 4.2.0 release <ArrowUpRight aria-hidden="true" size={15}/></a>
      </div>
    </div>
  </section>;
}

function InterestCard({ index }: { index: number }) {
  const visual = useSceneReveal<HTMLDivElement>('object');
  const copy = useSceneReveal<HTMLDivElement>();
  const item = interests[index];
  return <article className={s.object}>
    <div ref={visual} data-motion-panel><div className={s.objectStage}>{index === 0 ? <CinemaFrame/> : index === 1 ? <CompactDisc/> : <KnightPuzzle/>}</div></div>
    <div ref={copy} data-motion-item className={s.objectCopy}><span>{item.category.toLowerCase()}</span><h3>{item.title}</h3><p>{item.text}</p></div>
  </article>;
}

function OutsideTheBuild() {
  return <section id="studio-outside" className={s.outside}>
    <div className={s.sectionMarker}><span className={s.marker}/><span>Outside the build</span></div>
    <Entrance className={s.outsideTitle}><h2>Always another<br/>rabbit hole.</h2><p>Movies, music, puzzles, and the urge to figure out how the magic trick works.</p></Entrance>
    <div className={s.objects}>{interests.map((item, i) => <InterestCard key={item.title} index={i}/>)}</div>
  </section>;
}

function WritingRow({ index }: { index: number }) {
  const ref = useSceneReveal<HTMLAnchorElement>();
  const { title, slug, topic, date } = studioArticles[index];
  return <a ref={ref} href={`https://meetstream.ai/blog/${slug}`} target="_blank" rel="noreferrer">
    <span data-motion-item className={s.articleNumber}>0{index+1}</span><div data-motion-item><small>{topic}{date && ` / ${date}`}</small><h3>{title}</h3></div><ArrowUpRight/>
  </a>;
}

function Writing() {
  return <section id="studio-writing" className={s.writing}>
    <Entrance className={s.writingIntro}>
      <div className={s.sectionMarker}><span className={s.marker}/><span>Field notes</span></div>
      <h2>Give the work<br/>some context.</h2>
      <p>Writing demos, guides, and notes that make an integration easier to understand and use.</p>
      <a className={s.textLink} href="https://meetstream.ai/blog/author/arjun/" target="_blank" rel="noreferrer">All writing <ArrowUpRight size={18}/></a>
    </Entrance>
    <div className={s.writingList}>{studioArticles.map((article, i) => <WritingRow key={article.slug} index={i}/>)}</div>
  </section>;
}

export default function Studio() {
  return <MotionConfig reducedMotion="user"><div className={s.page}><a href="#studio-main" className={s.skip}>Skip to content</a><Navigation home/><main id="studio-main"><Hero/><Manifesto/><section id="studio-work" className={s.work}><div className={s.workHeading}><div className={s.sectionMarker}><span className={s.marker}/><span>Selected work / five projects</span></div><h2>Built to be<br/><span>used.</span></h2><div className={s.workIntro}><p>Backend work, AI workflows, and the developer experience around them.</p><a className={s.workJump} href="#studio-project-0" aria-label="Jump to projects"><ArrowDown size={22}/></a></div></div>{projects.map((p, index) => <Project key={p.title} index={index}/>)}<OpenSourceContribution/></section><section id="studio-about" className={s.about}><div className={s.sectionMarker}><span className={s.marker}/><span>The person behind the work</span></div><Entrance><h2>Make unfamiliar<br/>work easier<br/>to start.</h2></Entrance><div className={s.aboutBody}><p>I&apos;m Arjun Manivannan, a Computer Science student and AI Automation Intern at <a href="https://meetstream.ai" target="_blank" rel="noreferrer">MeetStream.ai</a>, working on agent workflows and backend systems. I first joined MeetStream as a Developer Relations Intern. Before that, I interned at <a href="https://maayasthra.com/" target="_blank" rel="noreferrer">Maayasthra</a>, helping automate internal workflows, fix backend issues, and improve performance.</p><div className={s.principles}>{['Start with something runnable.', 'Make the next step clear.', 'Let good defaults do some work.'].map(v => <div key={v}><ArrowUpRight size={18}/>{v}</div>)}</div></div></section><OutsideTheBuild/><Writing/></main><Footer/></div></MotionConfig>;
}
