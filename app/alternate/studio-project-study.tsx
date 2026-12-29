'use client';

import { useState, type CSSProperties } from 'react';
import { AudioLines, Braces, Check, GitBranch, MessageSquare, Radio, RotateCcw } from 'lucide-react';
import { AdapterFlow } from './adapter-flow';
import { TraceStudy, WalletStudy } from './studio-new-studies';
import s from './studio.module.css';

export function ProjectStudy({ index, title }: { index: number; title?: 'h4' | 'p' }) {
  const [active, setActive] = useState(0);
  if (index === 5) return <TraceStudy title={title}/>;
  if (index === 6) return <WalletStudy/>;
  if (index === 0) return <div className={s.captionStudy}><div className={s.studyBar}><span><Radio size={13}/> Meeting → meaning</span><AudioLines size={18}/></div><div className={s.waveform} aria-hidden="true">{Array.from({ length: 35 }, (_, i) => <i key={i} style={{ '--bar': `${18 + ((i * 37) % 67)}%`, '--delay': `${i * .025}s` } as CSSProperties}/>)}</div><div className={s.captionBubble}><small>Speaker 01</small><p>{['Good ideas deserve to be understood.', 'Les bonnes idées méritent d’être comprises.', 'Las buenas ideas merecen ser entendidas.'][active]}</p></div><div className={s.languageButtons}>{['English', 'Français', 'Español'].map((v, i) => <button key={v} aria-pressed={active === i} onClick={() => setActive(i)}>{v}</button>)}</div><span className={s.studyNote}>Illustrative caption · switch the language</span></div>;
  if (index === 1) return <div className={s.adapterStudy}><div className={s.frameworks}>{['OpenAI', 'Google ADK', 'CrewAI', 'LangGraph'].map((v, i) => <button key={v} aria-pressed={active === i} onClick={() => setActive(i)}>{v}</button>)}</div><AdapterFlow active={active}/><div className={s.adapterCore}><GitBranch size={36}/><span>One contract.</span></div><div className={s.adapterOutput}><span/> MIA / shared tools / streaming</div><span className={s.studyNote}>Architecture study · select a runtime</span></div>;
  if (index === 2) return <div className={s.labsStudy}><div className={s.labWindow}><div className={s.studyBar}><span><Braces size={16}/> MeetStream Labs</span><span>↗</span></div>{['Join a meeting', 'Receive a webhook', 'Stream the transcript'].map((v, i) => <div key={v} className={s.labLine}><span>0{i+1}</span><p>{v}</p><Check size={17}/></div>)}<div className={s.platforms}><span>Zoom</span><span>Google Meet</span><span>Teams</span></div></div><div className={s.floatingTag}>Clone. Configure. Run.</div><span className={s.studyNote}>Integration flow · visual study</span></div>;
  if (index === 3) return <div className={s.chatStudy}><div className={s.agentOrb}><AudioLines size={52}/></div><div className={s.chatBubble}>Hey assistant, what are the action items?</div><div className={s.chatAnswer}><MessageSquare size={18}/><span>Hear the request.<br/>Return the answer to the room.</span></div><span className={s.studyNote}>Hosted agent workflow · visual study</span></div>;
  return <div className={s.replayStudy}><div className={s.studyBar}><span>Interview / replay</span><RotateCcw size={16}/></div><div className={s.timeline}><div/><div/><div/><div/></div><div className={s.replayCursor}/><div className={s.replayCaption}><small>Review the conversation</small><p>Notice the patterns.<br/>Make the next answer clearer.</p></div><span className={s.studyNote}>Session replay · visual study</span></div>;
}
