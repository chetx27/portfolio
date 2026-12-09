'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { editingWork } from '@/content/editing';
import Image from 'next/image';
import { useState } from 'react';

export function EditingWork() {
    const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

    return (
        <section id="editing" className="chapter editing-chapter" aria-label="Editing work">
            <div className="kicker">
                <span className="kicker-box">07</span>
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
                        <GlitchText text="REELS // STAGE CUTS, PACING & VISUAL RHYTHM" play={hoveredSlug !== null} speed={16} />
                    </p>
                </div>
                <p className="lede" style={{ marginTop: 0 }}>
                    Outside writing code, I shape pacing, sound, and color across college fests, TEDxCITBengaluru, and social reels.
                </p>
            </div>

            <div className="reel-gallery">
                {editingWork.slice(0, 1).map((item, idx) => {
                    const isHot = hoveredSlug === item.slug;
                    return (
                        <article
                            key={item.slug}
                            className={`reel-card${isHot ? ' is-hot' : ''}`}
                            style={{ animationDelay: `${idx * 90}ms` }}
                            onPointerEnter={() => setHoveredSlug(item.slug)}
                            onPointerLeave={() => setHoveredSlug((prev) => (prev === item.slug ? null : prev))}
                        >
                            <div className="reel-frame">
                                {item.videoUrl ? (
                                    <video
                                        src={item.videoUrl}
                                        poster={item.coverImage}
                                        controls
                                        playsInline
                                        muted
                                        loop
                                        preload="metadata"
                                        className="reel-video"
                                    />
                                ) : item.externalUrl ? (
                                    <a
                                        href={item.externalUrl}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="reel-cover-link"
                                        data-cursor="open"
                                        data-cursor-label="WATCH"
                                        data-selbox
                                        data-sel-padx="6"
                                        data-sel-pady="6"
                                    >
                                        <Image src={item.coverImage} alt={item.title} fill sizes="(max-width: 800px) 100vw, 320px" />
                                        <span className="reel-sheen" aria-hidden="true" />
                                        <span className="reel-play-pulse" aria-hidden="true">
                                            <span>▶</span>
                                        </span>
                                        <span className="reel-ig-pill mono-xs">WATCH ON INSTAGRAM ↗</span>
                                    </a>
                                ) : (
                                    <div className="reel-cover-link">
                                        <Image src={item.coverImage} alt={item.title} fill sizes="(max-width: 800px) 100vw, 320px" />
                                        <span className="reel-sheen" aria-hidden="true" />
                                        <span className="reel-ig-pill mono-xs">TEDXCIT // COMING NEXT</span>
                                    </div>
                                )}
                            </div>

                            <div className="reel-meta">
                                <div className="reel-meta-top mono-xs">
                                    <span>{`${item.index} // ${item.spec}`}</span>
                                    <span className="meta-badge">{item.badge}</span>
                                </div>
                                <h3>
                                    <GlitchText text={item.title} play={isHot} speed={18} />
                                </h3>
                                <p className="reel-role">{item.role}</p>
                                <p className="reel-desc">{item.description}</p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
