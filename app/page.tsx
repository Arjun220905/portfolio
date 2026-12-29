import type { Metadata } from 'next';
import Studio from './alternate/studio';

const home = 'https://www.arjunmanivannan.com/';

export const metadata: Metadata = {
  alternates: { canonical: home },
  robots: { index: true, follow: true },
};

// Keep these facts in step with the About section. Search engines expect the two to match.
const profile = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: 'Arjun Manivannan' },
    {
      '@type': 'ProfilePage',
      '@id': `${home}#page`,
      url: home,
      isPartOf: { '@id': `${home}#website` },
      mainEntity: {
        '@type': 'Person',
        '@id': `${home}#person`,
        name: 'Arjun Manivannan',
        url: home,
        jobTitle: 'AI Automation Intern',
        description: 'Computer Science student working on AI agent workflows and backend systems.',
        worksFor: { '@type': 'Organization', name: 'MeetStream.ai', url: 'https://meetstream.ai' },
        sameAs: [
          'https://github.com/Arjun220905',
          'https://www.linkedin.com/in/arjun-manivannan/',
          'https://x.com/arjunsh1ps',
          'https://meetstream.ai/blog/author/arjun/',
        ],
      },
    },
  ],
};

export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
    <Studio />
  </>;
}
