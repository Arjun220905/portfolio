import type { ProjectShot } from '../alternate/studio-projects';

// Facts come from each project's public README, docs and saved test reports, read on 30 December 2026.
// Recheck them there before changing a number or a claim.
export type CaseStudy = {
  slug: string;
  name: string;
  shot?: ProjectShot;
  kind: string;
  headline: string;
  metaTitle: string;
  description: string;
  intro: string;
  role: string;
  stack: string[];
  languages: string[];
  source: string;
  license?: { name: string; url: string };
  problem: string;
  demo?: 'interrupt' | 'trust';
  steps: { title: string; text: string }[];
  choices: { title: string; text: string }[];
  broke?: { title: string; text: string }[];
  tested?: string[];
  models?: { name: string; missed: number; falseAlarms: number }[];
  limits: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'lingo',
    name: 'Lingo',
    shot: { src: 'lingo', alt: 'Lingo showing a live Tamil caption beside its English translation, with the conversation transcript below.' },
    problem: 'Following a call in a language you only half know means missing the detail. Lingo puts the translation next to the original while people are still talking, so you can check one against the other.',
    kind: 'MeetStream / open source',
    headline: 'Live translated captions for meetings',
    metaTitle: 'Lingo: Live Translated Meeting Captions | Arjun Manivannan',
    description: 'How Lingo adds live translated captions to Google Meet, Zoom and Microsoft Teams calls, then keeps a searchable transcript. A case study by Arjun Manivannan.',
    intro: 'Lingo lets you follow a Google Meet, Zoom or Microsoft Teams call in another language. Captions appear during the call with the speaker’s name. Afterwards you keep the transcript, the recording and a short overview.',
    role: 'Built at MeetStream. I wrote the first release, and colleagues have contributed since.',
    stack: ['JavaScript', 'Node.js', 'SQLite', 'Chrome extension', 'MeetStream API', 'translation APIs'],
    languages: ['JavaScript'],
    source: 'https://github.com/meetstream-ai/lingo',
    license: { name: 'MIT', url: 'https://opensource.org/license/mit' },
    steps: [
      { title: 'A bot joins the call', text: 'A visible MeetStream bot joins from the meeting invitation. It receives audio once someone admits it.' },
      { title: 'Speech becomes text', text: 'The chosen speech provider sends each turn to the Node.js server, labelled with who spoke.' },
      { title: 'Each turn is translated', text: 'The server saves the original and a translation job in SQLite, then translates the turn. One recording can have up to eight output languages.' },
      { title: 'Captions reach the viewer', text: 'Read them in the web app or in a movable overlay from the Chrome extension.' },
    ],
    choices: [
      { title: 'Speech and translation are separate', text: 'Recognising speech and translating text are different services. Lingo lets you pick a provider for each and only offers the languages that provider supports.' },
      { title: 'Work survives a restart', text: 'Translation jobs live in the database. If the server stops halfway through, it puts unfinished jobs back in the queue when it starts again.' },
      { title: 'Keys stay on the server', text: 'The extension never holds provider keys. Its access expires after 24 hours and can be revoked sooner.' },
      { title: 'You can take the transcript with you', text: 'Export it as VTT, SRT, HTML, Markdown, plain text or JSON.' },
    ],
    limits: [
      'The overlay works with meetings in the browser. For the Zoom and Teams desktop apps, read captions in the web app.',
      'Changing the spoken language restarts the recording, which leaves a gap in the captions.',
      'Lingo runs as a single server process with one SQLite database.',
      'Speech and translation providers charge for their own services.',
    ],
  },
  {
    slug: 'universal-agent-adapter',
    name: 'Universal Agent Adapter',
    demo: 'interrupt',
    problem: 'Every agent framework streams text, calls tools and stops in its own way. Without a shared contract, each one needs its own connection to the meeting. Worse, someone can interrupt in a live call, and the agent has to stop talking at once.',
    kind: 'MeetStream / agent infrastructure',
    headline: 'One adapter for four AI agent frameworks',
    metaTitle: 'Universal Agent Adapter for AI Agents | Arjun Manivannan',
    description: 'How one Python adapter connects OpenAI Agents SDK, Google ADK, CrewAI and LangGraph to a live meeting, and switches between them mid-call. By Arjun Manivannan.',
    intro: 'Universal Agent Adapter connects a meeting agent to OpenAI Agents SDK, Google ADK, CrewAI or LangGraph through one Python contract. You can switch frameworks during a call, and the same bot stays in the meeting.',
    role: 'Built at MeetStream. I wrote the first release, and colleagues have contributed since.',
    stack: ['Python', 'OpenAI Agents SDK', 'Google ADK', 'CrewAI', 'LangGraph', 'MeetStream MIA'],
    languages: ['Python'],
    source: 'https://github.com/meetstream-ai/universal-agent-adapter',
    steps: [
      { title: 'The meeting sends a request', text: 'MeetStream handles the bot, the audio and the chat. The adapter receives what was said.' },
      { title: 'The session host starts a turn', text: 'It allows one active turn per meeting and passes along a limited shared history.' },
      { title: 'The chosen framework answers', text: 'Each framework runs its own reasoning, but reports back with the same set of events.' },
      { title: 'The answer streams back', text: 'Speech starts as the text arrives, whichever framework produced it. The finished answer goes to the meeting chat.' },
    ],
    choices: [
      { title: 'Old answers can’t interrupt new ones', text: 'Every cancellation raises a generation number. Output from an earlier generation is dropped before it reaches the meeting.' },
      { title: 'Switching is prepared first', text: 'The adapter checks the new framework while the current one still works. If that check fails, the current one stays in place.' },
      { title: 'Uncertain writes aren’t repeated', text: 'A tool’s write is recorded before it runs. If the result is unclear, the adapter marks it unknown and leaves it alone.' },
      { title: 'Tools are shared', text: 'All four frameworks use the same approved tools, with the same input checks and time limits.' },
    ],
    broke: [
      { title: 'Speech recognition misheard the names', text: 'In one live test, “Google ADK” arrived as “Gribble ADK”, so the switch was refused. The adapter now has a fixed list of known mishearings. It still refuses any name it doesn’t recognise, because guessing could switch to the wrong framework.' },
      { title: 'The bot left, but the status said it hadn’t', text: 'People in the call saw the bot leave while the platform still listed it as present. I kept that check as a failure: the final report says nine out of ten. The adapter remembers the bot until its exit is confirmed.' },
    ],
    tested: [
      '216 Python tests passed on the release build, both locally and inside the container.',
      'All 12 ways to switch between the four frameworks are tested, including while a tool is still writing.',
      'Each framework ran 100 turns and 10 cancel-and-recover cycles using a stand-in model.',
    ],
    limits: [
      'This is a local pilot. Continuous production hosting was outside its scope.',
      'Live meeting tests covered Google ADK, LangGraph and CrewAI. OpenAI Agents SDK was tested without a live paid run.',
      'Shared history moves between frameworks. A framework’s own private memory does not.',
    ],
  },
  {
    slug: 'trace',
    name: 'Trace',
    shot: { src: 'trace', video: true, alt: 'Trace linking a decision to the transcript line behind it, then collecting approval before anything is published.' },
    problem: 'Teams agree things in meetings and lose the reasoning a week later. A summary alone doesn’t fix that, because you can’t tell what was really said. Trace keeps each decision tied to the words behind it.',
    kind: 'Personal build / agent workflows',
    headline: 'From meeting transcript to architecture decision',
    metaTitle: 'Trace: Meeting Transcripts to ADRs | Arjun Manivannan',
    description: 'How Trace turns engineering meeting transcripts into architecture decision records and owned tasks, with evidence and human review. By Arjun Manivannan.',
    intro: 'Trace reads an engineering meeting transcript and drafts the architecture decision records (ADRs) and tasks that came out of it. Each draft links to the words that support it. A person reviews everything before it goes to Linear, GitHub, Slack or Notion.',
    role: 'A personal project. I designed and built it.',
    stack: ['TypeScript', 'React', 'Cloudflare Workers', 'Cloudflare D1', 'Claude'],
    languages: ['TypeScript'],
    source: 'https://github.com/Arjun220905/engineering-decision-agent',
    license: { name: 'MIT', url: 'https://opensource.org/license/mit' },
    steps: [
      { title: 'Import a transcript', text: 'Paste text with speaker names, upload MeetStream JSON, or fetch a transcript by its ID.' },
      { title: 'Draft decisions and tasks', text: 'Simple rules look for phrases that signal a decision or a commitment. Claude is optional and can use more of the context.' },
      { title: 'Review the evidence', text: 'Every timestamp opens the exact turn. Correct the wording, the reasoning, the owner and the due date.' },
      { title: 'Publish what you approved', text: 'Send tasks to Linear or GitHub, a summary to Slack, and ADRs to Notion. You can also export Markdown.' },
    ],
    choices: [
      { title: 'It works without an AI key', text: 'The built-in rules look for phrases such as “we decided to” and “let’s use”. A person then checks whether it was really agreed.' },
      { title: 'AI output is checked', text: 'Claude’s answer must match the same data format as any import. It can’t approve its own drafts.' },
      { title: 'Deadlines need evidence', text: 'The rules leave due dates blank. Claude is told to use only dates stated in the meeting, and you can correct them in review.' },
      { title: 'No duplicate tasks', text: 'Trace records each delivery before sending it. Clicking Publish twice doesn’t create the task twice, and unclear results wait for a person.' },
    ],
    tested: [
      'Twelve workers tried to send the same task at once. Only one was allowed through.',
      'If the same meeting is edited in two places, the out-of-date save is rejected.',
      'Drafts that cite words nobody said, or name an owner who wasn’t in the meeting, are refused.',
    ],
    limits: [
      'It hasn’t yet been run end to end with a real meeting and live accounts. Publishing is tested against stand-in services.',
      'Trace works from finished transcripts. It doesn’t join or record meetings.',
      'Each person has their own workspace. Shared team workspaces aren’t included.',
      'Edits made after publishing stay in Trace, so existing tasks need a manual update.',
    ],
  },
  {
    slug: 'dynamic-wallet-trust-scoring',
    name: 'Dynamic Wallet Trust Scoring',
    shot: { src: 'wallet', ratio: '1120/708', dark: true, alt: 'The wallet dashboard asking for verification of a wallet at 99.4% fraud likelihood, with the four strongest reasons beside recent decisions.' },
    kind: 'College project / blockchain and machine learning',
    headline: 'A fraud score that remembers a wallet’s past',
    metaTitle: 'Dynamic Wallet Trust Scoring | Arjun Manivannan',
    description: 'How a college project scores Ethereum wallets for fraud risk with XGBoost, keeps a running trust score and explains each decision. By Arjun Manivannan.',
    intro: 'This project estimates how likely an Ethereum wallet is to be fraudulent, then turns each estimate into a trust score from 0 to 100. The dashboard shows the score, the reasons behind it and what to do next.',
    role: 'A college project. I wrote the model training, the API and the dashboard.',
    stack: ['Python', 'FastAPI', 'XGBoost', 'Web3.py', 'React', 'SQLite or PostgreSQL'],
    languages: ['Python', 'JavaScript'],
    source: 'https://github.com/Arjun220905/ai-powered-fraud-detection-layer-dwts',
    problem: 'A model gives you one probability at a time. One odd result shouldn’t condemn a wallet, and one good result shouldn’t clear it. The trust score moves a quarter of the way towards each new estimate, so a pattern counts for more than a single event.',
    demo: 'trust',
    steps: [
      { title: 'Read the wallet’s activity', text: 'Replay the historical dataset, or follow confirmed Ethereum blocks through a provider.' },
      { title: 'Estimate the risk', text: 'XGBoost turns the wallet’s behaviour into a fraud probability and lists what pushed it up or down.' },
      { title: 'Update the trust score', text: 'The new estimate moves the stored score. The score then maps to approve, delay, verify or block.' },
      { title: 'Show the evidence', text: 'The dashboard gives the strongest reasons first, with the wallet’s history and connections one click away.' },
    ],
    choices: [
      { title: 'No wallet in both sets', text: 'Some wallets appear more than once in the data. Each wallet’s rows stay together in either training or testing, so the model is never tested on a wallet it has seen.' },
      { title: 'New wallets wait', text: 'The model learned from full wallet histories. A live wallet stays on “observe” until there is enough activity to judge.' },
      { title: 'Chain changes can be undone', text: 'Ethereum sometimes replaces recent blocks. When that happens, the events and score changes from the old blocks are removed.' },
      { title: 'It advises, never acts', text: 'No money moves and no transaction is stopped. “Block” is a recommendation for a person or another app.' },
    ],
    models: [
      { name: 'Logistic regression', missed: 58, falseAlarms: 698 },
      { name: 'Random forest', missed: 35, falseAlarms: 8 },
      { name: 'XGBoost (used)', missed: 18, falseAlarms: 10 },
    ],
    broke: [
      { title: 'The second detector was worse than guessing', text: 'I tried an anomaly detector alongside the main model. It scored 0.34 on a scale where 0.5 is a coin toss, and I had set 0.60 as the minimum. It stays switched off.' },
      { title: 'Replayed data mixed with real scores', text: 'Early versions didn’t record where a score came from, so replaying old data could affect live wallets. Replay now starts from its own baseline and is stored separately.' },
      { title: 'Long breaks left it far behind', text: 'After hours offline, the block reader had a lot of old blocks to get through before it was useful. It now restarts near the latest block and shows exactly which blocks it skipped.' },
    ],
    limits: [
      'The model was trained on a public historical dataset. It hasn’t been proven on live wallets.',
      'The score thresholds are reasonable starting points. They haven’t been tuned against real losses.',
      'Pending transactions are limited to what the chosen provider can see.',
    ],
  },
];
