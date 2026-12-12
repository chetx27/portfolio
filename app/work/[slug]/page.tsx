import { CaseStudy } from '@/components/instrument/CaseStudy';
import { getNextWork, getWork, work } from '@/content/work';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return work.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = getWork(slug);
    if (!project) return {};
    const title = `${project.title} — Chethana - Portfolio`;
    return {
        title,
        description: project.tagline,
        openGraph: {
            title,
            description: project.tagline,
            images: [{ url: project.cover, alt: project.coverAlt }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: project.tagline,
            images: [project.cover],
        },
    };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getWork(slug);
    if (!project) notFound();
    return <CaseStudy project={project} next={getNextWork(project.slug)} />;
}
