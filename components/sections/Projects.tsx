'use client';

import { Button } from '@/components/ui/Button';
import { CommitLog } from '@/components/sections/CommitLog';
import { NotchCard } from '@/components/ui/NotchCard';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { Scribble } from '@/components/ui/Scribble';
import { SplitReveal } from '@/components/ui/SplitReveal';
import { ViewLink } from '@/components/ui/ViewLink';
import { PROJECTS, type Project } from '@/lib/data/projects';
import type { ContributionCell } from '@/lib/github';
import Image from 'next/image';

function Shot({ project, alt }: { project: Project; alt: string }) {
    const fit = project.slug === 'rootfood' ? 'object-contain object-center' : 'object-cover object-center';
    return <Image src={project.image} alt={alt} fill sizes="(min-width: 1024px) 720px, 100vw" className={fit} />;
}

function specLine(project: Project): string {
    const stack = project.stack.slice(0, 3).join(' / ');
    return project.status ? `${project.year} / ${stack} / ${project.status}` : `${project.year} / ${stack}`;
}

function Featured({ project, flip }: { project: Project; flip: boolean }) {
    return (
        <article className="group relative grid items-center gap-8 lg:grid-cols-12" data-cursor="view">
            <div className={flip ? 'lg:col-span-7 lg:col-start-6' : 'lg:col-span-7'}>
                <div className="relative">
                    <NotchCard corner="br" aspect="16 / 10" notchW={72} notchH={72} notch={<PixelIcon name="arrow-up-right" className="h-6 w-6 text-acid transition-transform duration-2 [@media(hover:hover)]:group-hover:rotate-45" />}>
                        <Shot project={project} alt={`${project.title} landing page`} />
                    </NotchCard>
                </div>
            </div>
            <div className={flip ? 'relative z-[2] lg:col-span-4 lg:col-start-1 lg:row-start-1' : 'relative z-[2] lg:col-span-4'}>
                <h3 className="display text-h2 text-text-1">{project.title}</h3>
                <p className="mt-4 max-w-[36ch] text-text-2">{project.description}</p>
                <p className="meta mt-4 text-text-3">{specLine(project)}</p>
                <div className="relative z-[2] mt-6 flex flex-wrap items-center gap-3">
                    {project.live ? (
                        <a href={project.live} target="_blank" rel="noreferrer noopener" className="meta inline-flex min-h-11 items-center rounded-pill bg-acid px-4 text-ink-0">
                            Live
                        </a>
                    ) : null}
                    {project.github ? (
                        <a href={project.github} target="_blank" rel="noreferrer noopener" className="meta inline-flex min-h-11 items-center text-acid">
                            GitHub
                        </a>
                    ) : null}
                    <a href={`/projects/${project.slug}`} className="meta inline-flex min-h-11 items-center text-text-2">
                        Details
                    </a>
                </div>
                {project.highlight ? <p className="relative z-[2] mt-3 max-w-[34ch] text-sm text-text-2">{project.highlight}</p> : null}
            </div>
            <ViewLink href={`/projects/${project.slug}`} className="absolute inset-0 z-[1]" >
                <span className="sr-only">{project.title} case study</span>
            </ViewLink>
        </article>
    );
}

function Card({ project }: { project: Project }) {
    return (
        <article className="group relative flex flex-col [@media(hover:hover)]:hover:-translate-y-1.5 transition-transform duration-2 ease-out" data-cursor="view">
            <p className="serif text-h2 text-text-1">{project.index}</p>
            <NotchCard
                corner="br"
                aspect="4 / 5"
                className="mt-3"
                notch={<span className="display text-lg leading-none text-text-1">{project.title}</span>}
            >
                <Shot project={project} alt={`${project.title} screenshot`} />
            </NotchCard>
            <p className="meta mt-4 text-text-2">
                <span className="mr-2 inline-block h-2 w-2 bg-acid" />
                {specLine(project)}
            </p>
            <p className="mt-3 text-text-2">{project.description}</p>
            <div className="relative z-[2] mt-4 flex flex-wrap gap-2">
                <Button href={`/projects/${project.slug}`} variant="outline">
                    Details
                </Button>
                {project.github ? (
                    <Button href={project.github} variant="white" external>
                        GitHub
                    </Button>
                ) : null}
                {project.live ? (
                    <Button href={project.live} variant="acid" external>
                        Live
                    </Button>
                ) : null}
            </div>
            <ViewLink href={`/projects/${project.slug}`} className="absolute inset-0 z-[1]">
                <span className="sr-only">{project.title} case study</span>
            </ViewLink>
        </article>
    );
}

export function Projects({ cells }: { cells: ContributionCell[] }) {
    const featured = PROJECTS.filter((project) => project.featured);
    const rest = PROJECTS.filter((project) => !project.featured);

    return (
        <section id="selected-projects" data-surface="ink" className="surface-ink section" aria-labelledby="work-title">
            <div className="shell relative">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="relative">
                        <Scribble kind="x" className="absolute -left-4 -top-6 hidden h-14 w-14 sm:block" />
                        <SplitReveal text="Selected work" as="h2" className="display text-h2 text-text-1" />
                    </div>
                    <p id="work-title" className="sr-only">
                        Selected work
                    </p>
                    <p className="meta text-text-3">0{PROJECTS.length} / Engineering case studies</p>
                </div>
                <div className="mt-16 space-y-24">
                    {featured.map((project, index) => (
                        <Featured key={project.slug} project={project} flip={index % 2 === 1} />
                    ))}
                </div>
                <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {rest.map((project) => (
                        <Card key={project.slug} project={project} />
                    ))}
                </div>
            </div>
            <CommitLog cells={cells} />
        </section>
    );
}
