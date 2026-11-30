import { About } from '@/components/instrument/About';
import { Contact } from '@/components/instrument/Contact';
import { Experience } from '@/components/instrument/Experience';
import { Hero } from '@/components/instrument/Hero';
import { WorkIndex } from '@/components/instrument/WorkIndex';
import { Writing } from '@/components/instrument/Writing';
import { getMediumPosts } from '@/lib/medium';

export const revalidate = 3600;

export default async function Page() {
    const posts = await getMediumPosts();

    return (
        <>
            <Hero />
            <WorkIndex />
            <About />
            <Experience />
            <Writing posts={posts} />
            <Contact />
        </>
    );
}
