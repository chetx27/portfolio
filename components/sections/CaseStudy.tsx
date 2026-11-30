import { Button } from '@/components/ui/Button';
import { NotchCard } from '@/components/ui/NotchCard';
import { Scribble } from '@/components/ui/Scribble';
import { ViewLink } from '@/components/ui/ViewLink';
import type { Project } from '@/lib/data/projects';
import { MAILTO } from '@/lib/data/socials';
import Image from 'next/image';
import type { ReactNode } from 'react';

function Block({
    id,
    title,
    children,
}: {
    id: string;
    title: string;
    children: ReactNode;
}) {
    return (
        <section id={id} className="scroll-mt-28 border-t border-line py-8" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="meta text-acid">
                {title}
            </h2>
            <div className="mt-4 max-w-[68ch] space-y-3 text-text-1">{children}</div>
        </section>
    );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
    const study = project.caseStudy;
    const nav = [
        study.problem ? { id: 'problem', label: 'Problem' } : null,
        study.approach || study.built?.length || study.challenge ? { id: 'approach', label: 'Approach' } : null,
        study.architecture?.length ? { id: 'architecture', label: 'Architecture' } : null,
    ].filter((item): item is { id: string; label: string } => Boolean(item));

    return (
        <article data-surface="ink" className="surface-ink pb-24">
            <div className="shell grid gap-10 py-16 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <div className="relative">
                        <Scribble kind="x" className="absolute -left-2 -top-8 h-16 w-16" />
                        <h1 className="display text-h1 text-text-1">{project.title}</h1>
                    </div>
                    <p className="mt-6 max-w-[52ch] text-text-2">{project.description}</p>
                    {project.highlight ? <p className="mt-4 max-w-[52ch] text-text-2">{project.highlight}</p> : null}
                </div>
                <dl className="meta space-y-4 text-text-2 lg:col-span-4">
                    <div>
                        <dt className="text-text-3">Role</dt>
                        <dd className="mt-1 text-text-1">{project.role}</dd>
                    </div>
                    <div>
                        <dt className="text-text-3">Year</dt>
                        <dd className="mt-1 text-text-1">{project.year}</dd>
                    </div>
                    <div>
                        <dt className="text-text-3">Stack</dt>
                        <dd className="mt-1 text-text-1">{project.stack.join(' / ')}</dd>
                    </div>
                    <div>
                        <dt className="text-text-3">Links</dt>
                        <dd className="mt-2 flex flex-wrap gap-3">
                            {project.github ? (
                                <a className="min-h-11 text-signal" href={project.github} target="_blank" rel="noreferrer noopener">
                                    Github
                                </a>
                            ) : null}
                            {project.live ? (
                                <a className="meta inline-flex min-h-11 items-center rounded-pill bg-acid px-4 text-ink-0" href={project.live} target="_blank" rel="noreferrer noopener">
                                    Live
                                </a>
                            ) : null}
                        </dd>
                    </div>
                </dl>
            </div>
            <div className="shell">
                <NotchCard corner="br" aspect={project.slug === 'rootfood' ? '16 / 10' : '16 / 9'} notchW={88} notchH={64} notch={<span className="meta text-text-1">{project.year}</span>}>
                    <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 1200px, 100vw"
                        className={project.slug === 'rootfood' ? 'object-contain object-center' : 'object-cover'}
                    />
                </NotchCard>
            </div>
            <div className="shell mt-12 grid gap-10 lg:grid-cols-12">
                <nav className="meta hidden text-text-3 lg:col-span-3 lg:block" aria-label="Case study sections">
                    <ul className="sticky top-24 space-y-3">
                        {nav.map((item) => (
                            <li key={item.id}>
                                <a className="inline-flex min-h-11 items-center hover:text-acid" href={`#${item.id}`}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="lg:col-span-8">
                    {study.problem ? (
                        <Block id="problem" title="Problem">
                            <p>{study.problem}</p>
                        </Block>
                    ) : null}
                    {study.approach || study.built?.length || study.challenge ? (
                        <Block id="approach" title="Approach">
                            {study.approach ? <p>{study.approach}</p> : null}
                            {study.built?.length ? (
                                <ul className="list-disc space-y-2 pl-5">
                                    {study.built.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            ) : null}
                            {study.challenge ? <p>{study.challenge}</p> : null}
                        </Block>
                    ) : null}
                    {study.architecture?.length ? (
                        <Block id="architecture" title="Architecture">
                            <ul className="list-disc space-y-2 pl-5">
                                {study.architecture.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </Block>
                    ) : null}
                </div>
            </div>
            <div className="shell mt-20 border-t border-line pt-10">
                <p className="meta text-text-3">Next project</p>
                <ViewLink href={`/projects/${next.slug}`} className="mt-4 grid items-end gap-6 lg:grid-cols-12">
                    <span className="display text-h1 text-text-1 lg:col-span-7">{next.title}</span>
                    <span className="relative block aspect-[16/9] lg:col-span-5">
                        <Image src={next.image} alt="" fill sizes="480px" className="object-cover" />
                    </span>
                </ViewLink>
                <div className="mt-8">
                    <Button href={MAILTO}>Let&apos;s talk</Button>
                </div>
            </div>
        </article>
    );
}
