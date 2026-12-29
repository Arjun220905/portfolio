// Facts come from each project's public README and docs, read on 29 December 2026.
// Recheck them there before changing a number or a claim.
export type CaseStudy = {
  slug: string;
  name: string;
  study: number;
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
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  steps: { title: string; text: string }[];
  choices: { title: string; text: string }[];
  limits: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'lingo',
    name: 'Lingo',
    study: 0,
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
    study: 1,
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
    limits: [
      'This is a local pilot. Continuous production hosting was outside its scope.',
      'In the last recorded voice test, all nine voice and switching checks passed. A tenth check, confirming that the bot had left, timed out.',
      'Live meeting tests covered Google ADK, LangGraph and CrewAI. OpenAI Agents SDK was tested without a live paid run.',
      'Shared history moves between frameworks. A framework’s own private memory does not.',
    ],
  },
  {
    slug: 'trace',
    name: 'Trace',
    study: 5,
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
    image: {
      src: '/work/trace-workspace.png', width: 1440, height: 1000,
      alt: 'Trace workspace listing five sample meetings, with an API v2 architecture review waiting to be checked.',
      caption: 'The Trace workspace with sample meetings.',
    },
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
    limits: [
      'Trace works from finished transcripts. It doesn’t join or record meetings.',
      'Each person has their own workspace. Shared team workspaces aren’t included.',
      'Edits made after publishing stay in Trace, so existing tasks need a manual update.',
    ],
  },
];
