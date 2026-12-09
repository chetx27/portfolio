'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { experience, type ExperienceEntry } from '@/content/experience';
import { formatRange } from '@/content/format';
import { useState } from 'react';

function shortOrg(org: string): string {
    if (org === 'GirlScript Summer of Code') return 'GSSoC';
    if (org === 'GDG Cambridge Institute of Technology') return 'GDG CIT';
    if (org === 'Inter-Collegiate Fest') return 'Fest Lead';
    return org;
}

function isCurrent(entry: ExperienceEntry): boolean {
    return entry.roles.some((role) => role.end === null);
}

export function Experience() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [viewAll, setViewAll] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const active = experience[selectedIndex] ?? experience[0];
    const total = experience.length;

    const step = (delta: number) => {
        setViewAll(false);
        setSelectedIndex((prev) => (prev + delta + total) % total);
    };

    return (
        <section id="experience" className="chapter experience-chapter" aria-label="Experience">
            <div className="kicker">
                <span className="kicker-box">04</span>
                <span>Experience</span>
            </div>

            <div className="exp-head">
                <h2 className="display">
                    Experience<span className="work-dot" aria-hidden="true" />
                </h2>
                <p className="lede" style={{ marginTop: 12 }}>
                    Places I&apos;ve worked, fellowships, and communities. Select any entry to inspect everything I did in the window.
                </p>
            </div>

            <div className="exp-layout">
                <div className="exp-list">
                    {experience.map((entry, index) => {
                        const primary = entry.roles[0];
                        const isSelected = !viewAll && index === selectedIndex;
                        const current = isCurrent(entry);

                        return (
                            <button
                                key={entry.org}
                                type="button"
                                aria-pressed={isSelected}
                                data-selbox
                                data-sel-padx="8"
                                data-sel-pady="6"
                                className={`exp-row-btn${isSelected ? ' is-selected' : ''}`}
                                onClick={() => {
                                    setViewAll(false);
                                    setSelectedIndex(index);
                                }}
                                onPointerEnter={() => setHoveredIndex(index)}
                                onPointerLeave={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
                            >
                                <span className="exp-row-idx mono-xs">
                                    {String(index + 1).padStart(2, '0')}
                                    {current ? <span className="exp-live-dot" title="Active" /> : null}
                                </span>
                                <span className="exp-row-main">
                                    <strong>
                                        <GlitchText text={entry.org} play={hoveredIndex === index} speed={18} />
                                    </strong>
                                    <span className="exp-row-role">
                                        {primary?.title}
                                        {entry.roles.length > 1 ? ` (+${entry.roles.length - 1} more)` : ''}
                                    </span>
                                </span>
                                <span className="exp-row-meta mono-xs">
                                    <span>{primary ? formatRange(primary.start, primary.end) : ''}</span>
                                    {entry.location || entry.mode ? (
                                        <span className="exp-row-loc">{[entry.location, entry.mode].filter(Boolean).join(' / ')}</span>
                                    ) : null}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <aside className="exp-window" aria-label="Experience details window">
                    <div className="exp-window-bar">
                        <div className="exp-window-dots" aria-hidden="true">
                            <span className="dot-accent" />
                            <span />
                            <span />
                        </div>
                        <p className="exp-window-title mono-xs">
                            {viewAll
                                ? `WORK_LOG // ALL ${String(total).padStart(2, '0')} PLACES`
                                : `WORK_LOG // ${String(selectedIndex + 1).padStart(2, '0')} OF ${String(total).padStart(2, '0')}`}
                        </p>
                        <button
                            type="button"
                            className={`exp-window-toggle mono-xs${viewAll ? ' is-on' : ''}`}
                            data-selbox
                            data-sel-padx="4"
                            data-sel-pady="3"
                            onClick={() => setViewAll((value) => !value)}
                        >
                            {viewAll ? 'Single view' : 'View all'}
                        </button>
                    </div>

                    <div className="exp-window-tabs" role="tablist" aria-label="Switch organization">
                        {experience.map((entry, index) => (
                            <button
                                key={entry.org}
                                type="button"
                                role="tab"
                                aria-selected={!viewAll && selectedIndex === index}
                                className={`exp-tab mono-xs${!viewAll && selectedIndex === index ? ' is-active' : ''}`}
                                onClick={() => {
                                    setViewAll(false);
                                    setSelectedIndex(index);
                                }}
                            >
                                {shortOrg(entry.org)}
                            </button>
                        ))}
                    </div>

                    <div className="exp-window-body" aria-live="polite">
                        {(viewAll ? experience : [active]).map((entry) => (
                            <div key={entry.org} className="exp-card">
                                <div className="exp-card-head">
                                    <div>
                                        <p className="mono-xs" style={{ color: 'var(--lavender)' }}>
                                            {[entry.location, entry.mode].filter(Boolean).join(' / ') || 'Remote'}
                                        </p>
                                        <h3>{entry.org}</h3>
                                    </div>
                                    {isCurrent(entry) ? <span className="meta-badge">ACTIVE</span> : <span className="meta-badge">COMPLETED</span>}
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
                            </div>
                        ))}
                    </div>

                    <div className="exp-window-foot">
                        <span className="mono-xs">
                            {viewAll ? `${total} organizations logged` : `${active.roles.length} role${active.roles.length > 1 ? 's' : ''} at ${shortOrg(active.org)}`}
                        </span>
                        <div className="exp-window-nav">
                            <button type="button" className="mono-xs" onClick={() => step(-1)}>
                                ← Prev
                            </button>
                            <button type="button" className="mono-xs" onClick={() => step(1)}>
                                Next →
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
}
