'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { ProjectBlock } from '@/components/instrument/ProjectBlock';
import { work } from '@/content/work';
import { useState } from 'react';

export function WorkIndex() {
    const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

    return (
        <section id="work" className="work-curtain" aria-labelledby="work-heading">
            <div className="work-slide">
                <div className="work-intro">
                    <div className="work-head">
                        <p className="work-kicker">
                            <span className="kicker-box">02</span>
                            <span>Selected work</span>
                        </p>
                        <h2 id="work-heading">
                            Selected
                            <br />
                            work<span className="work-dot" aria-hidden="true" />
                        </h2>
                    </div>
                    <p className="work-lede">
                        Three built systems across AI, computer vision, and full-stack. Open any of them for the full story.
                    </p>
                    <nav className="work-rail" aria-label="Projects">
                        {work.map((project) => (
                            <a
                                key={project.slug}
                                href={`#project-${project.slug}`}
                                data-selbox
                                data-sel-padx="10"
                                data-sel-pady="8"
                                onPointerEnter={() => setHoveredSlug(project.slug)}
                                onPointerLeave={() => setHoveredSlug((prev) => (prev === project.slug ? null : prev))}
                                onFocus={() => setHoveredSlug(project.slug)}
                                onBlur={() => setHoveredSlug((prev) => (prev === project.slug ? null : prev))}
                            >
                                <GlitchText text={`${project.index} ${project.title}`} play={hoveredSlug === project.slug} />
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

            {work.map((project, index) => (
                <ProjectBlock key={project.slug} project={project} index={index} />
            ))}
        </section>
    );
}
