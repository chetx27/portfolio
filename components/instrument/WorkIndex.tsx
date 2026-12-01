'use client';

import { work, type WorkProject } from '@/content/work';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const CROPS = ['12% center', '38% center', '62% center', '88% center'];

function WorkStrip({ project }: { project: WorkProject }) {
    const track = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const node = track.current;
        if (!node || reduce) return;
        let frame = 0;
        let running = true;
        let x = 0;

        const loop = () => {
            if (!running) return;
            const half = node.scrollWidth / 2;
            if (half > 0) {
                x = (x + 0.55) % half;
                node.style.transform = `translate3d(${-x}px, 0, -80px) rotateY(-22deg)`;
            }
            frame = window.requestAnimationFrame(loop);
        };

        const observer = new IntersectionObserver(([entry]) => {
            running = entry.isIntersecting;
            if (running) frame = window.requestAnimationFrame(loop);
            else window.cancelAnimationFrame(frame);
        });
        observer.observe(node);
        frame = window.requestAnimationFrame(loop);
        return () => {
            running = false;
            window.cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, []);

    const cards = [...CROPS, ...CROPS];
    return (
        <div className="work-stage">
            <p className="figcap">
                Fig. {project.index} — {project.title}
            </p>
            <div className="work-track" ref={track}>
                {cards.map((position, index) => (
                    <figure key={`${project.slug}-${index}`} className="work-panel">
                        <div className="work-shot">
                            <Image
                                src={project.cover}
                                alt=""
                                fill
                                sizes="240px"
                                style={{ objectPosition: position }}
                            />
                        </div>
                    </figure>
                ))}
            </div>
        </div>
    );
}

function ProjectCopy({ project }: { project: WorkProject }) {
    return (
        <div className="work-copy">
            <p className="mono">
                {project.index} / 0{work.length}
            </p>
            <h3>{project.title}</h3>
            <p className="mono work-meta">
                {project.year}
                {'  /  '}
                {project.role}
            </p>
            <p className="lede">{project.tagline}</p>
            <p className="mono work-links">
                <Link href={`/work/${project.slug}`}>Open the story</Link>
                {project.links.live ? (
                    <a href={project.links.live} target="_blank" rel="noreferrer noopener">
                        Live ↗
                    </a>
                ) : null}
                {project.links.github ? (
                    <a href={project.links.github} target="_blank" rel="noreferrer noopener">
                        GitHub ↗
                    </a>
                ) : null}
            </p>
        </div>
    );
}

export function WorkIndex() {
    return (
        <section id="work" aria-label="Selected work">
            <div className="chapter work-slide">
                <div className="work-intro">
                    <div className="work-head">
                        <h2>
                            Selected
                            <br />
                            work<span className="work-dot" aria-hidden="true" />
                        </h2>
                        <p>Three built systems. Open any of them for the full story.</p>
                    </div>
                    <nav className="work-rail" aria-label="Projects">
                        {work.map((project) => (
                            <a key={project.slug} href={`#project-${project.slug}`}>
                                {project.index} {project.title}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
            {work.map((project, index) => (
                <article key={project.slug} id={`project-${project.slug}`} className={`work-piece${index % 2 ? ' flip' : ''}`}>
                    <ProjectCopy project={project} />
                    <WorkStrip project={project} />
                </article>
            ))}
        </section>
    );
}
