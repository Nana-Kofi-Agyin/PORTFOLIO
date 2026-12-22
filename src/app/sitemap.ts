import type { MetadataRoute } from 'next';
import { publishedProjects, siteContent } from '@/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.siteUrl;
  const lastModified = new Date();

  const projectRoutes: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
