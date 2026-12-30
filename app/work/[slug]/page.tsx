import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Footer, Navigation } from '../../alternate/studio-shell';
import { AdapterStudy } from '../../alternate/adapter-study';
import { ProjectScreen } from '../../alternate/project-screen';
import shared from '../../alternate/studio.module.css';
import { caseStudies } from '../case-studies';
import { Demo } from '../demos';
import s from '../work.module.css';

const home = 'https://www.arjunmanivannan.com/';
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return caseStudies.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = caseStudies.find(study => study.slug === slug);
  if (!item) return {};
  const url = `${home}work/${slug}`;
  return {
    title: item.metaTitle,
    description: item.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article', siteName: 'Arjun Manivannan', url, title: item.metaTitle, description: item.description,
      images: [{ url: '/share.png', width: 1200, height: 630, alt: 'Arjun Manivannan. AI agent automation and backend systems.' }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = caseStudies.find(study => study.slug === slug);
  if (!item) notFound();
  const url = `${home}work/${slug}`;
  // Mark up only what the page shows.
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#page`, url, name: item.metaTitle, description: item.description,
        isPartOf: { '@id': `${home}#website` }, author: { '@id': `${home}#person` }, mainEntity: { '@id': `${url}#code` },
      },
      {
        '@type': 'SoftwareSourceCode', '@id': `${url}#code`, name: item.name, description: item.intro,
        codeRepository: item.source, programmingLanguage: item.languages,
        ...(item.license && { license: item.license.url }),
        contributor: { '@type': 'Person', '@id': `${home}#person`, name: 'Arjun Manivannan', url: home },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Arjun Manivannan', item: home },
          { '@type': 'ListItem', position: 2, name: item.name, item: url },
        ],
      },
    ],
  };
  return <div className={shared.page} id="studio-top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    <a href="#case-study" className={shared.skip}>Skip to content</a>
    <Navigation/>
    <main id="case-study" className={s.main}>
      <nav aria-label="Breadcrumb" className={s.crumbs}><Link href="/">Arjun Manivannan</Link><span aria-hidden="true">/</span><span aria-current="page">{item.name}</span></nav>
      <header className={s.top}>
        <div>
          <p className={s.kind}>{item.kind}</p>
          <h1>{item.name}<span>{item.headline}</span></h1>
          <p className={s.intro}>{item.intro}</p>
          <a className={`${shared.projectLink} ${s.source}`} href={item.source} target="_blank" rel="noreferrer">View the source on GitHub<ArrowUpRight size={20} aria-hidden="true"/></a>
        </div>
        <div className={shared.projectVisual} data-study={item.shot ? undefined : 1} data-screen={Boolean(item.shot)}><div className={shared.studyMotion}>{item.shot ? <ProjectScreen shot={item.shot} priority/> : <AdapterStudy/>}</div></div>
      </header>
      <dl className={s.facts}><div><dt>My part</dt><dd>{item.role}</dd></div><div><dt>Built with</dt><dd>{item.stack.join(', ')}</dd></div>{item.license && <div><dt>License</dt><dd><a href={item.license.url} target="_blank" rel="noreferrer">{item.license.name}</a></dd></div>}</dl>
      <section className={s.section} aria-labelledby="problem"><h2 id="problem">The problem</h2><p className={s.lead}>{item.problem}</p></section>
      {item.demo && <Demo kind={item.demo}/>}
      <section className={s.section} aria-labelledby="how"><h2 id="how">How it works</h2><ol className={s.steps}>{item.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></section>
      <section className={s.section} aria-labelledby="choices"><h2 id="choices">Design choices</h2><div className={s.choices}>{item.choices.map(choice => <div key={choice.title}><h3>{choice.title}</h3><p>{choice.text}</p></div>)}</div></section>
      {item.models && <section className={s.section} aria-labelledby="models"><h2 id="models">Choosing the model</h2><div className={s.results}><p>I compared three models on 1,968 rows they had never seen, 436 of them fraud. The best one caught 418.</p><table><thead><tr><th scope="col">Model</th><th scope="col">Fraud missed</th><th scope="col">False alarms</th></tr></thead><tbody>{item.models.map((model, i) => <tr key={model.name} data-used={i === item.models!.length - 1}><th scope="row">{model.name}</th><td>{model.missed}</td><td>{model.falseAlarms}</td></tr>)}</tbody></table></div></section>}
      {item.broke && <section className={s.section} aria-labelledby="broke"><h2 id="broke">What went wrong</h2><div className={s.stories}>{item.broke.map(story => <div key={story.title}><h3>{story.title}</h3><p>{story.text}</p></div>)}</div></section>}
      {item.tested && <section className={s.section} aria-labelledby="tested"><h2 id="tested">How I tested it</h2><ul className={s.limits}>{item.tested.map(test => <li key={test}>{test}</li>)}</ul></section>}
      <section className={s.section} aria-labelledby="limits"><h2 id="limits">Current limits</h2><ul className={s.limits}>{item.limits.map(limit => <li key={limit}>{limit}</li>)}</ul></section>
      <nav className={s.more} aria-label="More projects"><h2>More projects</h2>{caseStudies.filter(other => other.slug !== slug).map(other => <a key={other.slug} href={`/work/${other.slug}`}><span>{other.name}<small>{other.headline}</small></span><ArrowUpRight aria-hidden="true"/></a>)}</nav>
    </main>
    <Footer/>
  </div>;
}
