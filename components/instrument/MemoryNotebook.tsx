'use client';

import { memories, type MemoryEntry } from '@/content/notebook';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function MemoryNotebook() {
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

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

    const selectedMemory: MemoryEntry | null = selectedIdx !== null ? memories[selectedIdx] : null;

    return (
        <section id="notebook" className="notebook-chapter" aria-label="My Notebook">
            <div className="notebook-head">
                <h2 className="notebook-heading">
                    My <span className="notebook-script">Notebook</span>
                </h2>
            </div>

            <div className="notebook-full-stage">
                <div className="notebook-track">
                    {[0, 1].map((dup) => (
                        <div key={dup} className="notebook-group" aria-hidden={dup === 1}>
                            {memories.map((item, idx) => (
                                <button
                                    key={`${dup}-${item.slug}`}
                                    type="button"
                                    className="notebook-slide-card"
                                    tabIndex={dup === 1 ? -1 : 0}
                                    data-cursor="open"
                                    data-cursor-label="VIEW"
                                    data-selbox
                                    data-sel-padx="6"
                                    data-sel-pady="6"
                                    onClick={() => setSelectedIdx(idx)}
                                >
                                    <div className="notebook-photo-box">
                                        <Image
                                            src={item.image}
                                            alt={dup === 0 ? item.caption : ''}
                                            fill
                                            sizes="(max-width: 800px) 240px, 320px"
                                            style={{ objectPosition: item.objectPosition ?? 'center' }}
                                        />
                                    </div>
                                    <div className="notebook-below">
                                        <span className="notebook-below-place">{item.place}</span>
                                        <span className="notebook-below-role mono-xs">
                                            {`${item.role} · ${item.year}`}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ))}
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
