import type { MetadataRoute } from 'next';
import { BASE_URL, LEGAL_UPDATED_ISO } from '../lib/site';
import { TECHNIQUES } from '../lib/guide';

export default function sitemap(): MetadataRoute.Sitemap {
    const policyDate = new Date(`${LEGAL_UPDATED_ISO}T00:00:00Z`);
    return [
        { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
        { url: `${BASE_URL}/how-to-play`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/techniques`, changeFrequency: 'monthly', priority: 0.8 },
        ...TECHNIQUES.map((t) => ({ url: `${BASE_URL}/techniques/${t.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
        { url: `${BASE_URL}/book-guide`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${BASE_URL}/about`, changeFrequency: 'yearly', priority: 0.5 },
        { url: `${BASE_URL}/privacy`, lastModified: policyDate, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${BASE_URL}/accessibility`, lastModified: policyDate, changeFrequency: 'yearly', priority: 0.3 },
    ];
}
