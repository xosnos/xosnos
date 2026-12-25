import type { MetadataRoute } from 'next';
import { listPublishedProjects } from '@/data/projects';
import { SITE_URL } from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  // Only index existing pages. Section anchors and API routes are not pages.
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/projects` },
    ...listPublishedProjects().map((project) => ({
      url: `${SITE_URL}/projects/${project.id}`,
    })),
  ];
}
