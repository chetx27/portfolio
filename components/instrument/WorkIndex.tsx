'use client';

import { Hairline, SectionHeader } from '@/components/instrument/primitives';
import { work } from '@/content/work';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type PointerEvent } from 'react';

export function WorkIndex() {
    const [hot, setHot] = useState<string | null>(null);
    const preview = useRef<HTMLDivElement>(null);
    const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

    const move = (event: PointerEvent) => {
        pos.current.x = event.clientX + 28;
        pos.current.y = event.clientY + 28;
        const node = preview.current;
        if (!node) return;
        pos.current.cx += (pos.current.x - pos.current.cx) * 0.12;
        pos.current.cy += (pos.current.y - pos.current.cy) * 0.12;
        node.style.transform = `translate3d(${pos.current.cx}px, ${pos.current.cy}px, 0)`;
    };

    const active = work.find((project) => project.slug === hot);

    return (
        <section id="work" className="section">
            <div className="shell">
                <SectionHeader index="01" label="Work" title="Selected work" count={`(0${work.length})`} />
                <div className={`work-list${hot ? ' is-hot' : ''}`} style={{ marginTop: 'var(--space-7)' }} onPointerMove={move} onPointerLeave={() => setHot(null)}>
                    <Hairline />
                    {work.map((project) => (
                        <div key={project.slug}>
                            <Link
                                className={`work-row${hot === project.slug ? ' is-hot' : ''}`}
                                href={`/work/${project.slug}`}
                                data-cursor="View"
                                onPointerEnter={() => setHot(project.slug)}
                            >
                                <span className="mono-xs">{project.index}</span>
                                <span className="title d1">{project.title}</span>
                                <span className="meta">
                                    <span className="lede" style={{ color: 'var(--ink-2)', display: 'block' }}>
                                        {project.tagline}
                                    </span>
                                    <span className="mono-xs" style={{ display: 'block', marginTop: 'var(--space-3)' }}>
                                        {project.stack.join(' / ')}
                                    </span>
                                </span>
                                <span className="year mono-xs">{project.year}</span>
                                <span className="mobile-cover">
                                    <Image src={project.cover} alt="" fill sizes="100vw" style={{ objectFit: project.fit }} />
                                </span>
                            </Link>
                            <Hairline />
                        </div>
                    ))}
                </div>
            </div>
            <div ref={preview} className={`hover-preview${active ? ' is-on' : ''}`} style={{ opacity: active ? 1 : 0 }} aria-hidden="true">
                {active ? <Image src={active.cover} alt="" fill sizes="360px" style={{ objectFit: active.fit }} /> : null}
            </div>
        </section>
    );
}
