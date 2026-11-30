import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/site';
import { work } from '@/content/work';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
        ...work.map((project) => ({
            url: `${SITE_URL}/work/${project.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        })),
    ];
}
