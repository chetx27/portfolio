import { About } from '@/components/instrument/About';
import { Contact } from '@/components/instrument/Contact';
import { EditingWork } from '@/components/instrument/EditingWork';
import { Experience } from '@/components/instrument/Experience';
import { Hero } from '@/components/instrument/Hero';
import { Manifesto } from '@/components/instrument/Manifesto';
import { MemoryNotebook } from '@/components/instrument/MemoryNotebook';
import { Practice } from '@/components/instrument/Practice';
import { StackMarquee } from '@/components/instrument/StackMarquee';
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
            <Manifesto />
            <Practice />
            <StackMarquee />
            <MemoryNotebook />
            <Experience />
            <About />
            <EditingWork />
            <Writing posts={posts} />
            <Contact />
        </>
    );
}
