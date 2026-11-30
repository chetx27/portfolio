import { work } from '@/content/work';
import { redirect } from 'next/navigation';

export function generateStaticParams() {
    return work.map((project) => ({ slug: project.slug }));
}

export default async function LegacyProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    redirect(`/work/${slug}`);
}
