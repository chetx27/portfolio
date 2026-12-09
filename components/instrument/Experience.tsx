'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { experience, linkedInHighlights, type ExperienceEntry } from '@/content/experience';
import { formatRange } from '@/content/format';
import Image from 'next/image';
import { useState } from 'react';

function isCurrent(entry: ExperienceEntry): boolean {
    return entry.roles.some((role) => role.end === null);
}

export function Experience() {
    const [hoveredPost, setHoveredPost] = useState<string | null>(null);

    return (
        <section id="experience" className="chapter experience-chapter" aria-label="Experience">
            <div className="kicker">
                <span className="kicker-box">05</span>
                <span>Experience</span>
            </div>

            <div className="exp-head">
                <h2 className="display">
                    Experience<span className="work-dot" aria-hidden="true" />
                </h2>
                <p className="lede" style={{ marginTop: 12 }}>
                    Programs, media teams, and communities I&apos;ve contributed to across engineering, Web3, and visual storytelling.
                </p>
            </div>

            <div className="exp-grid-clean">
                <div className="exp-timeline">
                    {experience.map((entry, idx) => (
                        <article key={entry.org} className="exp-entry-card">
                            <div className="exp-entry-head">
                                <span className="mono-xs" style={{ color: 'var(--lavender)' }}>
                                    {String(idx + 1).padStart(2, '0')}
                                </span>
                                <div className="exp-entry-title">
                                    <h3>{entry.org}</h3>
                                    {entry.location || entry.mode ? (
                                        <span className="mono-xs">
                                            {[entry.location, entry.mode].filter(Boolean).join(' / ')}
                                        </span>
                                    ) : null}
                                </div>
                                {isCurrent(entry) ? <span className="meta-badge">ACTIVE</span> : null}
                            </div>

                            <div className="exp-roles-stack">
                                {entry.roles.map((role) => (
                                    <div key={`${entry.org}-${role.title}`} className="exp-role-detail">
                                        <div className="exp-role-top">
                                            <strong>{role.title}</strong>
                                            <span className="mono-xs">{formatRange(role.start, role.end)}</span>
                                        </div>
                                        {role.description ? <p className="exp-role-desc">{role.description}</p> : null}
                                        {role.tags?.length ? (
                                            <div className="exp-tags-list">
                                                {role.tags.map((tag) => (
                                                    <span key={tag} className="meta-badge">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <aside className="exp-posts-col" aria-label="LinkedIn Highlights">
                    <p className="mono-xs exp-posts-label">LINKEDIN HIGHLIGHTS</p>
                    <div className="exp-posts-stack">
                        {linkedInHighlights.map((post) => (
                            <a
                                key={post.url}
                                href={post.url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="linkedin-card"
                                data-cursor="open"
                                data-cursor-label="POST"
                                data-selbox
                                data-sel-padx="8"
                                data-sel-pady="6"
                                onPointerEnter={() => setHoveredPost(post.url)}
                                onPointerLeave={() => setHoveredPost((prev) => (prev === post.url ? null : prev))}
                            >
                                <div className="linkedin-card-media">
                                    <Image src={post.image} alt={post.title} fill sizes="(max-width: 900px) 100vw, 420px" />
                                </div>
                                <div className="linkedin-card-body">
                                    <span className="mono-xs" style={{ color: 'var(--lavender)' }}>
                                        {post.org}
                                    </span>
                                    <h4>
                                        <GlitchText text={post.title} play={hoveredPost === post.url} speed={18} />
                                    </h4>
                                    <p>{post.summary}</p>
                                    <span className="linkedin-card-cta mono-xs">Read post on LinkedIn ↗</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </aside>
            </div>
        </section>
    );
}
