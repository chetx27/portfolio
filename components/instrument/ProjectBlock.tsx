'use client';

import { Coverflow } from '@/components/instrument/Coverflow';
import { GlitchText } from '@/components/instrument/GlitchText';
import { ShowcaseWindow } from '@/components/instrument/ShowcaseWindow';
import { Slideshow } from '@/components/instrument/Slideshow';
import { work, type WorkProject } from '@/content/work';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

function clamp(value: number) {
    return Math.min(1, Math.max(0, value));
}

export function ProjectBlock({ project, index }: { project: WorkProject; index: number }) {
    const piece = useRef<HTMLElement>(null);
    const body = useRef<HTMLDivElement>(null);
    const [hot, setHot] = useState(false);
    const [btnHot, setBtnHot] = useState(false);
    const flip = index === 1;

    useEffect(() => {
        const node = piece.current;
        if (!node) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;

        const onScroll = () => {
            const next = node.nextElementSibling ?? document.getElementById('experience') ?? document.getElementById('manifesto');
            const target = body.current;
            if (!next || !target) return;
            const progress = clamp(1 - next.getBoundingClientRect().top / window.innerHeight);
            target.style.transform = `perspective(1200px) rotateX(${progress * 8}deg) scale(${1 - progress * 0.05})`;
            target.style.opacity = String(1 - progress * 0.55);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    return (
        <article
            ref={piece}
            id={`project-${project.slug}`}
            className={`work-piece${flip ? ' flip' : ''}`}
            style={{ zIndex: index + 2, background: index % 2 === 0 ? 'var(--bg-01)' : 'var(--bg-02)' }}
        >
            <div className="piece-body" ref={body}>
                <div className={`work-copy${hot ? ' is-hot' : ''}`}>
                    <p className="mono">
                        {project.index} / {String(work.length).padStart(2, '0')}
                    </p>
                    <h3>
                        <Link href={`/work/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <div className="piece-rule" />
                    <dl className="piece-meta">
                        <div>
                            <dt>Year</dt>
                            <dd>
                                <span>{project.year}</span>
                                {project.links.live ? <span className="meta-badge">DEPLOYED</span> : <span className="meta-badge">SYSTEM</span>}
                            </dd>
                        </div>
                        <div>
                            <dt>Role</dt>
                            <dd>{project.role}</dd>
                        </div>
                        <div>
                            <dt>Stack</dt>
                            <dd>{project.stack.join(' / ')}</dd>
                        </div>
                    </dl>
                    <p className="piece-copy">{project.tagline}</p>
                    <div className="piece-links">
                        <Link
                            className={`view-case${btnHot ? ' is-hover' : ''}`}
                            href={`/work/${project.slug}`}
                            data-selbox
                            data-sel-padx="6"
                            data-sel-pady="4"
                            onPointerEnter={() => setBtnHot(true)}
                            onPointerLeave={() => setBtnHot(false)}
                        >
                            <span>
                                <GlitchText text="View case →" play={hot || btnHot} speed={24} />
                            </span>
                        </Link>
                        {project.links.live ? (
                            <a href={project.links.live} target="_blank" rel="noreferrer noopener" data-selbox data-sel-padx="6" data-sel-pady="4">
                                Live ↗
                            </a>
                        ) : null}
                        {project.links.github ? (
                            <a href={project.links.github} target="_blank" rel="noreferrer noopener" data-selbox data-sel-padx="6" data-sel-pady="4">
                                GitHub ↗
                            </a>
                        ) : null}
                    </div>
                </div>
                {index === 0 ? (
                    <Coverflow project={project} hot={hot} onHot={setHot} />
                ) : index === 1 ? (
                    <Slideshow project={project} hot={hot} onHot={setHot} />
                ) : (
                    <ShowcaseWindow project={project} hot={hot} onHot={setHot} />
                )}
            </div>
        </article>
    );
}
