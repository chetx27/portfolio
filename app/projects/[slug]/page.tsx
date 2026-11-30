import { CaseStudy } from '@/components/sections/CaseStudy';
import { getNextProject, getProject, PROJECTS } from '@/lib/data/projects';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};
    return {
        title: `${project.title} - ${project.stack.slice(0, 3).join(', ')}`,
        description: project.description,
    };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();
    return <CaseStudy project={project} next={getNextProject(project.slug)} />;
}
