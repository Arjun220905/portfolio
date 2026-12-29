import type { MetadataRoute } from 'next';

// Add each new indexable page here. /alternate stays out because it is noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://www.arjunmanivannan.com/' }];
}
