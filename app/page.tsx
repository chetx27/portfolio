import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { Music } from '@/components/sections/Music';
import { Projects } from '@/components/sections/Projects';
import { Writing } from '@/components/sections/Writing';
import { getContributions, getRepoCount } from '@/lib/github';
import { getMediumPosts } from '@/lib/medium';

export const revalidate = 3600;

export default async function Page() {
    const [repos, cells, posts] = await Promise.all([getRepoCount(), getContributions(), getMediumPosts()]);

    return (
        <>
            <Hero repos={repos} />
            <Marquee />
            <About />
            <Projects cells={cells} />
            <Experience />
            <Music />
            <Writing posts={posts} />
            <Contact />
        </>
    );
}
