import { projects as previousProjects } from './content';

// Public READMEs checked 10 November 2026. Keep the archived portfolio unchanged.
const existing = previousProjects.map((project, study) => ({
  ...project,
  study,
  category: study === 0 ? 'MeetStream / multilingual accessibility'
    : study === 1 ? 'MeetStream / agent infrastructure' : project.category.toLowerCase(),
}));

export type ProjectShot = { src: string; alt: string; video?: boolean; ratio?: string; dark?: boolean };
type StudioProject = (typeof existing)[number] & {
  fact: { value: string; label: string };
  shot?: ProjectShot;
  page?: string;
};

// Screens are captured from each project running locally.
export const studioProjects: StudioProject[] = [
  {
    ...existing[0],
    page: '/work/lingo',
    fact: { value: '8', label: 'transcript languages per recording, with VTT and SRT export' },
    shot: { src: 'lingo', alt: 'Lingo showing a live Tamil caption beside its English translation, with the conversation transcript below.' },
  },
  {
    ...existing[1],
    page: '/work/universal-agent-adapter',
    fact: { value: '4', label: 'agent runtimes behind one contract, switchable mid-meeting' },
  },
  {
    title: 'Trace',
    page: '/work/trace',
    category: 'Personal build / agent workflows',
    text: 'Turns meeting transcripts into evidence-linked architecture decisions, ADR drafts, and owned action items. A review-before-publish workflow connects approved outputs to Linear, GitHub, Slack, and Notion, with a delivery ledger that guards against duplicate writes.',
    stack: 'TypeScript · React · Cloudflare D1 · Claude',
    href: 'https://github.com/Arjun220905/engineering-decision-agent',
    signal: 'Reference app · evidence, human review, and delivery tracking',
    linkLabel: 'Explore project',
    fact: { value: '4', label: 'destinations, and nothing is published before a person reviews it' },
    shot: { src: 'trace', video: true, alt: 'Trace linking a decision to the transcript line behind it, then collecting approval before anything is published.' },
    study: 5,
  },
  {
    title: 'Dynamic Wallet Trust Scoring',
    page: '/work/dynamic-wallet-trust-scoring',
    category: 'College project / blockchain & machine learning',
    text: 'Combines XGBoost wallet-risk estimates with stateful trust scores and a React investigation console. Tracks confirmed Ethereum activity with persistent history, duplicate-safe updates, and chain-reorganisation recovery.',
    stack: 'Python · FastAPI · XGBoost · Web3.py · React',
    href: 'https://github.com/Arjun220905/ai-powered-fraud-detection-layer-dwts',
    signal: 'Research prototype · historical wallet data · advisory risk decisions',
    linkLabel: 'Explore project',
    fact: { value: '0.97', label: 'F1 on 1,968 held-out rows, with no wallet in both splits' },
    shot: { src: 'wallet', ratio: '1120/708', dark: true, alt: 'The wallet dashboard asking for verification of a wallet at 99.4% fraud likelihood, with the four strongest reasons beside recent decisions.' },
    study: 6,
  },
  {
    ...existing[4],
    category: 'Personal build / interview practice',
    linkLabel: 'Explore project',
    fact: { value: '6', label: 'speaking measures reported in every session replay' },
    shot: { src: 'copilot', ratio: '1060/846', alt: 'Interview Copilot replaying a session. One weak answer stands out on the confidence timeline, with its filler words highlighted in the transcript.' },
  },
];
