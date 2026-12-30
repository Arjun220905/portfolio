'use client';

import { useState } from 'react';
import { GitBranch } from 'lucide-react';
import { AdapterFlow } from './adapter-flow';
import s from './studio.module.css';

export function AdapterStudy() {
  const [active, setActive] = useState(0);
  return <div className={s.adapterStudy}><div className={s.frameworks}>{['OpenAI', 'Google ADK', 'CrewAI', 'LangGraph'].map((v, i) => <button key={v} aria-pressed={active === i} onClick={() => setActive(i)}>{v}</button>)}</div><AdapterFlow active={active}/><div className={s.adapterCore}><GitBranch size={36}/><span>One contract.</span></div><div className={s.adapterOutput}><span/> MIA / shared tools / streaming</div><span className={s.studyNote}>Select a framework</span></div>;
}
