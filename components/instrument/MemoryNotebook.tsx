'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { memories, type MemoryEntry } from '@/content/notebook';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export function MemoryNotebook() {
    const frameRef = useRef<HTMLDivElement>(null);
    const [hot, setHot] = useState(false);
    const [playing, setPlaying] = useState(true);
    const [hovered, setHovered] = useState<MemoryEntry | null>(null);
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [size, setSize] = useState({ w: 0, h: 0 });
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

    const measure = () => {
        const rect = frameRef.current?.getBoundingClientRect();
        if (rect) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    };

    useEffect(() => {
        if (selectedIdx === null) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedIdx(null);
            if (event.key === 'ArrowRight') {
                setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % memories.length));
            }
            if (event.key === 'ArrowLeft') {
                setSelectedIdx((prev) => (prev === null ? 0 : (prev - 1 + memories.length) % memories.length));
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedIdx]);

    const activeReadout = hovered ?? memories[0];
    const selectedMemory = selectedIdx !== null ? memories[selectedIdx] : null;

    return (
        <section id="notebook" className="notebook-chapter" aria-label="My notebook and memory lane">
            <div className="piece-body">
                <div className={`work-copy${hot ? ' is-hot' : ''}`}>
                    <div className="kicker" style={{ marginBottom: 14 }}>
                        <span className="kicker-box">04</span>
                        <span>Memory lane</span>
                    </div>

                    <p className="mono">
                        01 / {String(memories.length).padStart(2, '0')} FRAMES
                    </p>
                    <h3>
                        <button type="button" className="notebook-title-btn" onClick={() => setSelectedIdx(0)}>
                            My Notebook
                        </button>
                    </h3>
                    <div className="piece-rule" />

                    <dl className="piece-meta">
                        <div>
                            <dt>Chapter</dt>
                            <dd>
                                <span>Memory Lane</span>
                                <span className="meta-badge">PLACES &amp; TEAMS</span>
                            </dd>
                        </div>
                        <div>
                            <dt>Places</dt>
                            <dd>Chiguru · ETHMumbai · TEDx · GDG CIT</dd>
                        </div>
                        <div>
                            <dt>Archive</dt>
                            <dd>Hackathons · Stage Media · Community</dd>
                        </div>
                    </dl>

                    <p className="piece-copy">
                        Snapshots from the rooms I&apos;ve built, shipped, and led media in — an open memory lane of hackathons, stage reels, and the teams behind the work.
                    </p>

                    <div className="piece-links">
                        <button
                            type="button"
                            className="view-case"
                            data-selbox
                            data-sel-padx="6"
                            data-sel-pady="4"
                            onClick={() => setSelectedIdx(0)}
                        >
                            <span>
                                <GlitchText text="Open notebook →" play={hot} speed={22} />
                            </span>
                        </button>
                        <button
                            type="button"
                            className="notebook-toggle mono-xs"
                            aria-pressed={!playing}
                            data-selbox
                            data-sel-padx="6"
                            data-sel-pady="4"
                            onClick={() => setPlaying((v) => !v)}
                        >
                            {playing ? 'Pause reel' : 'Play reel'}
                        </button>
                    </div>
                </div>

                <div className="media-col">
                    <p className="figcap">
                        <GlitchText text="Fig. 04 — Memory Lane & Places I've Worked" play={hot} />
                    </p>

                    <div
                        ref={frameRef}
                        className={`media-frame notebook-stage${hot ? ' is-hot' : ''}${playing ? '' : ' is-paused'}`}
                        data-cursor="open"
                        data-cursor-label="INSPECT"
                        style={{
                            transform: hot
                                ? `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                                : 'perspective(1400px) rotateX(0deg) rotateY(0deg)',
                        }}
                        onPointerEnter={() => {
                            setHot(true);
                            measure();
                        }}
                        onPointerMove={(event) => {
                            const rect = frameRef.current?.getBoundingClientRect();
                            if (rect && rect.width > 0 && rect.height > 0) {
                                const nx = (event.clientX - rect.left) / rect.width - 0.5;
                                const ny = (event.clientY - rect.top) / rect.height - 0.5;
                                setTilt({ rx: Number((-ny * 3.8).toFixed(2)), ry: Number((nx * 4.5).toFixed(2)) });
                            }
                        }}
                        onPointerLeave={() => {
                            setHot(false);
                            setHovered(null);
                            setTilt({ rx: 0, ry: 0 });
                        }}
                    >
                        <div className="notebook-viewport">
                            <div className="notebook-track">
                                {[0, 1].map((dup) => (
                                    <div key={dup} className="notebook-group" aria-hidden={dup === 1}>
                                        {memories.map((item, idx) => (
                                            <button
                                                key={`${dup}-${item.slug}`}
                                                type="button"
                                                className="notebook-card"
                                                tabIndex={dup === 1 ? -1 : 0}
                                                onPointerEnter={() => setHovered(item)}
                                                onFocus={() => setHovered(item)}
                                                onClick={() => setSelectedIdx(idx)}
                                            >
                                                <div className="notebook-face">
                                                    <Image
                                                        src={item.image}
                                                        alt={dup === 0 ? item.caption : ''}
                                                        fill
                                                        sizes="260px"
                                                        style={{ objectPosition: item.objectPosition ?? 'center' }}
                                                    />
                                                    <div className="flow-card-scrim" />
                                                    <div className="notebook-card-overlay">
                                                        <span className="flow-card-tag mono-xs">
                                                            {`${item.index} // ${item.year}`}
                                                        </span>
                                                        <div className="notebook-card-copy">
                                                            <strong>{item.place}</strong>
                                                            <span>{item.role}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="notebook-reflect" aria-hidden="true">
                                                    <Image
                                                        src={item.image}
                                                        alt=""
                                                        fill
                                                        sizes="260px"
                                                        style={{ objectPosition: item.objectPosition ?? 'center' }}
                                                    />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p className="flow-caption">
                            {`Memory Lane / ${activeReadout.index} of ${String(memories.length).padStart(2, '0')} — ${activeReadout.place}`}
                        </p>

                        <div className="selbox" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                            <span>
                                {size.w} × {size.h}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {selectedMemory ? (
                <div
                    className="notebook-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedMemory.caption}
                    onClick={() => setSelectedIdx(null)}
                >
                    <div className="notebook-dialog" onClick={(event) => event.stopPropagation()}>
                        <div className="exp-window-bar">
                            <div className="exp-window-dots" aria-hidden="true">
                                <span className="dot-accent" />
                                <span />
                                <span />
                            </div>
                            <p className="exp-window-title mono-xs">
                                {`NOTEBOOK // ${selectedMemory.index} OF ${String(memories.length).padStart(2, '0')} — ${selectedMemory.place}`}
                            </p>
                            <button
                                type="button"
                                className="exp-window-toggle mono-xs"
                                onClick={() => setSelectedIdx(null)}
                            >
                                Close [Esc]
                            </button>
                        </div>

                        <div className="notebook-dialog-media">
                            <Image
                                src={selectedMemory.image}
                                alt={selectedMemory.caption}
                                fill
                                sizes="(max-width: 900px) 92vw, 760px"
                            />
                        </div>

                        <div className="notebook-dialog-foot">
                            <div>
                                <p className="mono-xs" style={{ color: 'var(--lavender)' }}>
                                    {`${selectedMemory.role} · ${selectedMemory.year}`}
                                </p>
                                <h4>{selectedMemory.caption}</h4>
                                <p>{selectedMemory.note}</p>
                            </div>
                            <div className="exp-window-nav">
                                <button
                                    type="button"
                                    className="mono-xs"
                                    onClick={() =>
                                        setSelectedIdx((prev) =>
                                            prev === null ? 0 : (prev - 1 + memories.length) % memories.length,
                                        )
                                    }
                                >
                                    ← Prev
                                </button>
                                <button
                                    type="button"
                                    className="mono-xs"
                                    onClick={() =>
                                        setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % memories.length))
                                    }
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
}
