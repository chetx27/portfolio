'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import type { WorkProject } from '@/content/work';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const HOLD = 2400;

const PIPELINE_COLUMNS = [
    {
        role: '01 // CAPTURE',
        name: 'WEBCAM\nFRAME',
        spec: 'OPENCV VIDEO LOOP',
        bg: '#f2f1ed',
        fg: '#0b0911',
        muted: 'rgba(11, 9, 17, 0.58)',
    },
    {
        role: '02 // TRACKING',
        name: '21-POINT\nLANDMARKS',
        spec: 'MEDIAPIPE HANDS',
        bg: '#0b0911',
        fg: '#edecf1',
        muted: 'rgba(237, 236, 241, 0.58)',
    },
    {
        role: '03 // MAPPING',
        name: 'GESTURE\nCLASSIFIER',
        spec: 'INTENT FILTERING',
        bg: '#1c1826',
        fg: '#edecf1',
        muted: 'rgba(237, 236, 241, 0.58)',
    },
    {
        role: '04 // ACTION',
        name: 'OS\nCONTROL',
        spec: 'POINTER · CLICK · SCROLL',
        bg: '#b4a1fb',
        fg: '#0b0911',
        muted: 'rgba(11, 9, 17, 0.65)',
    },
];

const GESTURE_MAP = [
    { gesture: 'Point', action: 'Cursor tracking', detail: 'Index tip smooth-mapped to desktop pointer' },
    { gesture: 'Pinch', action: 'Primary click', detail: 'Thumb-index contact threshold trigger' },
    { gesture: 'Two-finger', action: 'Scroll & drag', detail: 'Continuous vertical scroll control' },
    { gesture: 'Open palm', action: 'Neutral clutch', detail: 'Pauses tracking to prevent accidental input' },
];

const SLIDE_LABELS = ['Vision Pipeline', 'Architecture Split', 'Gesture Bindings', 'System Visual'];

export function Slideshow({
    project,
    hot = false,
    onHot,
}: {
    project: WorkProject;
    hot?: boolean;
    onHot?: (_value: boolean) => void;
}) {
    const router = useRouter();
    const root = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [visible, setVisible] = useState(false);
    const [reduce, setReduce] = useState(false);
    const [narrow, setNarrow] = useState(false);
    const [size, setSize] = useState({ w: 0, h: 0 });
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

    useEffect(() => {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const narrowQuery = window.matchMedia('(max-width: 900px)');
        const apply = () => setReduce(motion.matches);
        const applyNarrow = () => setNarrow(narrowQuery.matches);
        apply();
        applyNarrow();
        motion.addEventListener('change', apply);
        narrowQuery.addEventListener('change', applyNarrow);
        const node = root.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
        observer.observe(node);
        return () => {
            motion.removeEventListener('change', apply);
            narrowQuery.removeEventListener('change', applyNarrow);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (reduce || !playing || !visible) return;
        const timer = window.setTimeout(() => setIndex((value) => (value + 1) % SLIDE_LABELS.length), HOLD);
        return () => window.clearTimeout(timer);
    }, [index, playing, visible, reduce]);

    const measure = () => {
        const rect = frame.current?.getBoundingClientRect();
        if (rect) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    };

    const showColumns = index === 1;

    return (
        <div className="media-col" ref={root}>
            <p className="figcap">
                <GlitchText text={`Fig. ${project.index} — ${project.title}`} play={hot} />
            </p>
            <div className="media-wrap">
                <div
                    ref={frame}
                    role="region"
                    aria-label={`${project.title} interactive showcase`}
                    tabIndex={0}
                    className={`media-frame slideshow${hot ? ' is-hot' : ''}`}
                    data-cursor="open"
                    data-cursor-label="OPEN"
                    style={
                        narrow
                            ? undefined
                            : {
                                  transform: hot
                                      ? `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                                      : 'perspective(1400px) rotateX(0deg) rotateY(0deg)',
                              }
                    }
                    onPointerEnter={() => {
                        if (narrow) return;
                        onHot?.(true);
                        measure();
                    }}
                    onPointerMove={(event) => {
                        if (narrow) return;
                        const rect = frame.current?.getBoundingClientRect();
                        if (rect && rect.width > 0 && rect.height > 0) {
                            const nx = (event.clientX - rect.left) / rect.width - 0.5;
                            const ny = (event.clientY - rect.top) / rect.height - 0.5;
                            setTilt({ rx: Number((-ny * 4.5).toFixed(2)), ry: Number((nx * 5.5).toFixed(2)) });
                        }
                    }}
                    onPointerLeave={() => {
                        onHot?.(false);
                        setTilt({ rx: 0, ry: 0 });
                    }}
                    onClick={(event) => {
                        if ((event.target as HTMLElement | null)?.closest('button, a')) return;
                        router.push(`/work/${project.slug}`);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            setIndex((v) => (v + 1) % SLIDE_LABELS.length);
                        }
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            setIndex((v) => (v - 1 + SLIDE_LABELS.length) % SLIDE_LABELS.length);
                        }
                        if (event.key === 'Enter') {
                            router.push(`/work/${project.slug}`);
                        }
                    }}
                >
                    <div className="slide-viewport">
                        {/* Slide 0: Interactive 21-pt Hand Landmark Vision Visual + GitHub Link */}
                        <div className={`slide slide-vision${index === 0 ? ' on' : ''}`} aria-hidden={index !== 0}>
                            <div className="slide-hero-grid" aria-hidden="true" />
                            <div className="vision-layout">
                                <div className="vision-diagram" aria-hidden="true">
                                    <svg viewBox="0 0 220 220" className="vision-hand-svg">
                                        <g stroke="rgba(180,161,251,0.55)" strokeWidth="1.5" fill="none">
                                            <polyline points="110,190 72,155 48,128 34,104" />
                                            <polyline points="110,190 92,135 84,96 80,62 78,34" />
                                            <polyline points="110,190 110,130 110,88 110,50 110,22" />
                                            <polyline points="110,190 130,136 138,96 144,64 148,38" />
                                            <polyline points="110,190 148,148 164,118 176,92 184,70" />
                                        </g>
                                        {[
                                            [110, 190], [72, 155], [48, 128], [34, 104],
                                            [92, 135], [84, 96], [80, 62], [78, 34],
                                            [110, 130], [110, 88], [110, 50], [110, 22],
                                            [130, 136], [138, 96], [144, 64], [148, 38],
                                            [148, 148], [164, 118], [176, 92], [184, 70],
                                        ].map(([cx, cy], nodeIdx) => (
                                            <circle
                                                key={nodeIdx}
                                                cx={cx}
                                                cy={cy}
                                                r={nodeIdx === 0 || nodeIdx === 11 ? 4.2 : 3}
                                                fill={nodeIdx % 4 === 3 ? '#b4a1fb' : '#edecf1'}
                                            />
                                        ))}
                                    </svg>
                                </div>
                                <div className="vision-copy">
                                    <span className="slide-hero-kicker mono-xs">HANDS-FREE DESKTOP ACCESSIBILITY</span>
                                    <p className="vision-lead">
                                        Turns any commodity webcam into a real-time OS pointer and gesture controller without specialized hardware.
                                    </p>
                                    <div className="slide-hero-pills mono-xs">
                                        <span>WEBCAM</span>
                                        <span>OPENCV</span>
                                        <span>MEDIAPIPE</span>
                                        <span>OS HOOKS</span>
                                    </div>
                                    {project.links.github ? (
                                        <a
                                            href={project.links.github}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="vision-gh-link mono-xs"
                                            onClick={(event) => event.stopPropagation()}
                                        >
                                            github.com/chetx27/TrinetraAI ↗
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        </div>

                        {/* Slide 1: 4-Column Staggered Architecture Split */}
                        <div className={`slide columns${showColumns ? ' on' : ''}`} aria-hidden={!showColumns}>
                            {PIPELINE_COLUMNS.map((col, column) => (
                                <div
                                    key={col.role}
                                    className="column column-panel"
                                    style={{
                                        transitionDelay: `${column * 90}ms`,
                                        background: col.bg,
                                        color: col.fg,
                                    }}
                                >
                                    <span className="col-role mono-xs" style={{ color: col.muted }}>
                                        {col.role}
                                    </span>
                                    <strong className="col-title">{col.name}</strong>
                                    <span className="col-spec mono-xs" style={{ color: col.muted }}>
                                        {col.spec}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Slide 2: Gesture Vocabulary Spec */}
                        <div className={`slide slide-spec${index === 2 ? ' on' : ''}`} aria-hidden={index !== 2}>
                            <div className="slide-spec-head">
                                <span className="spec-glyph">Cv</span>
                                <div className="spec-meta">
                                    <span className="mono-xs">GESTURE VOCABULARY</span>
                                    <strong>MediaPipe Hands · 21 Landmarks</strong>
                                </div>
                            </div>
                            <div className="slide-spec-list">
                                {GESTURE_MAP.map((row) => (
                                    <div key={row.gesture} className="spec-row">
                                        <span className="spec-key">{row.gesture}</span>
                                        <span className="spec-action">{row.action}</span>
                                        <span className="spec-detail">{row.detail}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Slide 3: Project Visual */}
                        <div className={`slide${index === 3 ? ' on' : ''}`} aria-hidden={index !== 3}>
                            <Image src={project.cover} alt={project.coverAlt} fill sizes="640px" style={{ objectPosition: 'center center' }} />
                        </div>

                        <p className="slide-chip">{SLIDE_LABELS[index]}</p>

                        <div className="slide-dots" aria-label="Slide selector">
                            {SLIDE_LABELS.map((label, slideIdx) => (
                                <button
                                    key={label}
                                    type="button"
                                    aria-label={`Show ${label}`}
                                    aria-pressed={index === slideIdx}
                                    className={`slide-dot${index === slideIdx ? ' is-active' : ''}`}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setIndex(slideIdx);
                                    }}
                                />
                            ))}
                        </div>

                        <div className="slide-progress" aria-hidden="true">
                            <span
                                key={`${index}-${playing && visible && !reduce ? 'run' : 'hold'}`}
                                className={playing && visible && !reduce ? 'run' : ''}
                            />
                        </div>
                    </div>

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
                <button
                    type="button"
                    className="slide-pause"
                    aria-pressed={!playing}
                    data-selbox
                    data-sel-padx="4"
                    data-sel-pady="4"
                    onClick={() => setPlaying((value) => !value)}
                >
                    {playing ? 'Pause' : 'Play'}
                </button>
            </div>
        </div>
    );
}
