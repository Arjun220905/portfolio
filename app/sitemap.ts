import type { MetadataRoute } from 'next';
import { caseStudies } from './work/case-studies';

const home = 'https://www.arjunmanivannan.com/';

// Add each new indexable page here. /alternate stays out because it is noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: home }, ...caseStudies.map(({ slug }) => ({ url: `${home}work/${slug}` }))];
}
