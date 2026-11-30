'use client';

import TransitionLink from '@/components/TransitionLink';
import { cn } from '@/lib/utils';
import type { IProject } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowUpRight, Github } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

type GlassProjectCardProps = {
    project: IProject;
    index: number;
    totalCards: number;
};

function GlassProjectCard({ project, index, totalCards }: GlassProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const techSignal = project.techStack.join(' · ');
    const panelIsGrey = index % 2 === 0;

    useEffect(() => {
        const card = cardRef.current;
        const container = containerRef.current;
        if (!card || !container) return;

        const targetScale = 1 - (totalCards - index - 1) * 0.022;

        gsap.set(card, { scale: 1, transformOrigin: 'center top' });

        const trigger = ScrollTrigger.create({
            trigger: container,
            start: 'top center',
            end: 'bottom center',
            scrub: 0.65,
            onUpdate: (self) => {
                const scale = gsap.utils.interpolate(
                    1,
                    targetScale,
                    self.progress,
                );
                gsap.set(card, {
                    scale: Math.max(scale, targetScale),
                    transformOrigin: 'center top',
                });
            },
        });

        return () => trigger.kill();
    }, [index, totalCards]);

    return (
        <div
            ref={containerRef}
            className="flex h-[105vh] max-md:h-auto max-md:min-h-0 items-center justify-center sticky max-md:relative top-[6vh] max-md:top-0 max-md:mb-8"
            style={{ zIndex: index + 20 }}
        >
            <div
                ref={cardRef}
                className="relative w-[min(98vw,1280px)]"
                style={{
                    top: `calc(-2vh + ${index * 18}px)`,
                    transformOrigin: 'top',
                }}
            >
                <article className="glass-project-card relative overflow-hidden border-2 border-primary bg-background">
                    <div className="grid min-h-[560px] max-md:min-h-0 lg:min-h-[640px] lg:grid-cols-[1.15fr_0.85fr]">
                        <div className="duotone-media-wrap relative min-h-[240px] sm:min-h-[300px] overflow-hidden border-b-2 border-primary lg:min-h-full lg:border-b-0 lg:border-r-2 lg:border-primary">
                            <Image
                                src={project.longThumbnail}
                                alt={project.title}
                                fill
                                className="object-cover object-top duotone-media"
                                sizes="(max-width: 1024px) 98vw, 720px"
                                priority={index === 0}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/40" />

                            <span className="brutal-step-num absolute left-4 top-2 sm:left-6 sm:top-4 opacity-90">
                                {(index + 1).toString().padStart(2, '0')}
                            </span>
                        </div>

                        <div
                            className={cn(
                                'relative flex flex-col justify-center gap-5 sm:gap-7 p-6 sm:p-10 lg:p-12',
                                panelIsGrey
                                    ? 'bg-secondary text-secondary-foreground'
                                    : 'bg-background text-foreground',
                            )}
                        >
                            <div className="relative">
                                <p
                                    className={cn(
                                        'text-xs font-medium uppercase tracking-[0.32em] sm:text-[13px]',
                                        panelIsGrey
                                            ? 'text-black/60'
                                            : 'text-muted-foreground',
                                    )}
                                >
                                    {project.year} · Selected work
                                </p>
                                <h3
                                    className={cn(
                                        'mt-3 font-anton text-[clamp(2rem,6vw,4.25rem)] leading-[0.95] lowercase',
                                        panelIsGrey ? 'text-black' : 'text-primary',
                                    )}
                                >
                                    {project.title}
                                </h3>
                            </div>

                            <p
                                className={cn(
                                    'relative max-w-[42ch] text-base leading-relaxed sm:text-[17px]',
                                    panelIsGrey ? 'text-black/85' : 'text-foreground',
                                )}
                            >
                                {project.description}
                            </p>

                            <p
                                className={cn(
                                    'relative max-w-[44ch] text-sm leading-relaxed font-medium tracking-wide uppercase',
                                    panelIsGrey ? 'text-black/70' : 'text-primary',
                                )}
                            >
                                {techSignal}
                            </p>

                            {project.highlight && (
                                <p
                                    className={cn(
                                        'relative max-w-[44ch] text-sm leading-relaxed border-l-4 border-primary pl-4',
                                        panelIsGrey
                                            ? 'text-black/75'
                                            : 'text-muted-foreground',
                                    )}
                                >
                                    {project.highlight}
                                </p>
                            )}

                            <div className="brutal-divider-x w-full opacity-70" />

                            <div className="relative flex flex-wrap gap-2.5 pt-1">
                                {project.sourceCode && (
                                    <a
                                        href={project.sourceCode}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="brutal-btn inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition duration-200 hover:bg-primary hover:text-black"
                                    >
                                        <Github size={15} />
                                        GitHub
                                    </a>
                                )}
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="brutal-btn inline-flex items-center gap-2 border-2 border-foreground bg-transparent px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition duration-200 hover:bg-primary hover:text-black hover:border-primary"
                                    >
                                        Live demo
                                        <ArrowUpRight size={15} />
                                    </a>
                                )}
                                <TransitionLink
                                    href={`/projects/${project.slug}`}
                                    className="brutal-btn inline-flex items-center gap-2 border-2 border-primary bg-primary text-primary-foreground px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition duration-200 hover:bg-foreground hover:text-background hover:border-foreground"
                                >
                                    Case study
                                    <ArrowUpRight size={15} />
                                </TransitionLink>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}

type StackedProjectCardsProps = {
    projects: IProject[];
    className?: string;
};

export function StackedProjectCards({
    projects,
    className,
}: StackedProjectCardsProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        gsap.fromTo(
            section,
            { opacity: 0 },
            { opacity: 1, duration: 0.8, ease: 'power2.out' },
        );
    }, []);

    return (
        <div ref={sectionRef} className={cn('relative w-full', className)}>
            {projects.map((project, index) => (
                <GlassProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    totalCards={projects.length}
                />
            ))}
        </div>
    );
}

export default StackedProjectCards;
