'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { editingWork } from '@/content/editing';
import { useState } from 'react';

const TIMELINE_BARS = [24, 58, 42, 86, 64, 34, 92, 52, 74, 38, 84, 60, 44, 78, 96, 48, 66, 36, 88, 54, 70, 40, 80, 50];

export function EditingWork() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const current = editingWork[activeIndex] ?? editingWork[0];

    return (
        <section id="editing" className="chapter editing-chapter" aria-label="Editing work">
            <div className="kicker">
                <span className="kicker-box">06</span>
                <span>Other side than coding</span>
            </div>

            <div className="editing-head">
                <div>
                    <h2 className="display">
                        Editing
                        <br />
                        work<span className="work-dot" aria-hidden="true" />
                    </h2>
                    <p className="editing-sub mono-xs">
                        <GlitchText text="OFF THE KEYBOARD // CUTS, RHYTHM, COLOR & REELS" play={hoveredIndex !== null} speed={16} />
                    </p>
                </div>
                <p className="lede" style={{ marginTop: 0 }}>
                    Outside writing code, I shape pacing, color, and rhythm — cutting reels across TEDxCITBengaluru, GDG CIT, and fest campaigns.
                </p>
            </div>

            <div className="editing-grid">
                <div className="editing-deck">
                    {editingWork.map((item, index) => {
                        const selected = index === activeIndex;
                        return (
                            <button
                                key={item.slug}
                                type="button"
                                aria-pressed={selected}
                                className={`edit-card${selected ? ' is-selected' : ''}`}
                                data-cursor="open"
                                data-cursor-label={item.externalUrl ? 'WATCH' : 'PREVIEW'}
                                data-selbox
                                data-sel-padx="8"
                                data-sel-pady="6"
                                onClick={() => setActiveIndex(index)}
                                onPointerEnter={() => setHoveredIndex(index)}
                                onPointerLeave={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
                            >
                                <div className="edit-card-top mono-xs">
                                    <span>{`${item.index} // ${item.category}`}</span>
                                    <span className="meta-badge">{item.status}</span>
                                </div>
                                <h3>
                                    <GlitchText text={item.title} play={hoveredIndex === index} speed={18} />
                                </h3>
                                <p className="edit-card-role">{item.role}</p>
                                <div className="edit-card-tools mono-xs">
                                    {item.tools.join('  /  ')}
                                </div>
                            </button>
                        );
                    })}
                </div>

                <div className="edit-monitor" aria-live="polite">
                    <div className="exp-window-bar">
                        <div className="exp-window-dots" aria-hidden="true">
                            <span className="dot-accent" />
                            <span />
                            <span />
                        </div>
                        <p className="exp-window-title mono-xs">{`NLE_MONITOR // ${current.spec}`}</p>
                        <span className="mono-xs" style={{ color: 'var(--lavender)' }}>
                            ● {current.year}
                        </span>
                    </div>

                    <div className="edit-screen">
                        {current.videoUrl ? (
                            <video src={current.videoUrl} controls playsInline className="edit-video" />
                        ) : current.externalUrl ? (
                            <a
                                href={current.externalUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="edit-placeholder edit-reel-link"
                                data-cursor="open"
                                data-cursor-label="OPEN REEL"
                            >
                                <div className="edit-safe-frame" aria-hidden="true">
                                    <span className="edit-rec mono-xs">
                                        <i /> {current.index} — {current.title}
                                    </span>
                                    <span className="mono-xs">{'INSTAGRAM REEL // LIVE'}</span>
                                </div>
                                <div className="edit-waveform" aria-hidden="true">
                                    {TIMELINE_BARS.map((height, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                height: `${height}%`,
                                                opacity: idx % 3 === 0 ? 0.92 : 0.44,
                                            }}
                                        />
                                    ))}
                                </div>
                                <div className="edit-reel-cta">
                                    <span className="edit-placeholder-note mono-xs">CLICK TO OPEN REEL ON INSTAGRAM ↗</span>
                                    <span className="meta-badge">REEL {current.index}</span>
                                </div>
                            </a>
                        ) : (
                            <div className="edit-placeholder">
                                <div className="edit-safe-frame" aria-hidden="true">
                                    <span className="edit-rec mono-xs">
                                        <i /> {current.index} — {current.title}
                                    </span>
                                    <span className="mono-xs">{'16:9 // 9:16 READY'}</span>
                                </div>
                                <div className="edit-waveform" aria-hidden="true">
                                    {TIMELINE_BARS.map((height, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                height: `${height}%`,
                                                opacity: idx % 3 === 0 ? 0.9 : 0.42,
                                            }}
                                        />
                                    ))}
                                </div>
                                <p className="edit-placeholder-note mono-xs">
                                    Slot reserved for upcoming GDG, TEDx &amp; fest reel links
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="edit-monitor-meta">
                        <div className="edit-monitor-copy">
                            <h3>{current.title}</h3>
                            <p>{current.description}</p>
                        </div>
                        {current.externalUrl ? (
                            <a
                                href={current.externalUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="view-case"
                                data-selbox
                                data-sel-padx="6"
                                data-sel-pady="4"
                            >
                                <span>Watch reel ↗</span>
                            </a>
                        ) : null}
                    </div>
                </div>
            </div>
        </section>
    );
}
