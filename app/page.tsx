import { About } from '@/components/instrument/About';
import { Contact } from '@/components/instrument/Contact';
import { Hero } from '@/components/instrument/Hero';
import { Manifesto } from '@/components/instrument/Manifesto';
import { Practice } from '@/components/instrument/Practice';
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
            <About />
            <Writing posts={posts} />
            <Contact />
        </>
    );
}
