'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { experience, type ExperienceEntry } from '@/content/experience';
import { formatRange } from '@/content/format';


function isCurrent(entry: ExperienceEntry): boolean {
    return entry.roles.some((role) => role.end === null);
}

export function Experience() {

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

            </div>
        </section>
    );
}
