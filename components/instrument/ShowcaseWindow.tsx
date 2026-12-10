'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import type { WorkProject } from '@/content/work';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type BroadcastCity = {
    city: string;
    region: string;
    focus: string;
    summary: string;
    wave: number[];
};

const CITIES: BroadcastCity[] = [
    {
        city: 'Mumbai',
        region: 'West Broadcast Cluster',
        focus: 'Carrier & Anomaly Tracking',
        summary: 'Continuous broadcast audio stream analyzed for sudden modulation shifts and interference.',
        wave: [32, 68, 84, 54, 42, 90, 76, 48, 66, 80, 52, 38, 72, 60],
    },
    {
        city: 'New Delhi',
        region: 'North Broadcast Cluster',
        focus: 'Multi-Channel Pattern Scan',
        summary: 'Concurrent stream ingestion separating clean voice/music signals from irregular channel bursts.',
        wave: [26, 48, 62, 44, 78, 56, 64, 38, 72, 58, 42, 68, 50, 34],
    },
    {
        city: 'Chennai',
        region: 'South Broadcast Cluster',
        focus: 'Regional Stream Continuity',
        summary: 'Real-time signal monitoring highlighting silence drops, drift events, and cross-band noise.',
        wave: [40, 56, 72, 60, 82, 48, 68, 76, 52, 64, 74, 46, 58, 42],
    },
    {
        city: 'Hyderabad',
        region: 'Deccan Broadcast Cluster',
        focus: 'AI Pattern Classification',
        summary: 'ML classifier tagging recurring broadcast patterns without manual human scanning.',
        wave: [36, 62, 48, 86, 70, 44, 92, 58, 66, 40, 82, 54, 68, 46],
    },
];

const PIPELINE_STEPS = [
    {
        step: '01',
        name: 'Signal Ingest',
        detail: 'Captures live regional radio streams continuously across Indian cities.',
    },
    {
        step: '02',
        name: 'Feature Extraction',
        detail: 'Transforms raw audio streams into visual waveform and spectral patterns.',
    },
    {
        step: '03',
        name: 'ML Pattern Layer',
        detail: 'Flags unusual broadcast shifts and anomalies automatically without manual listening.',
    },
    {
        step: '04',
        name: 'Interactive Dashboard',
        detail: 'Visualizes live multi-city feeds and AI detections in a Next.js + TypeScript interface.',
    },
];

const VIEWS = ['Overview', 'City Streams', 'AI Pipeline'] as const;

export function ShowcaseWindow({
    project,
    hot,
    onHot,
}: {
    project: WorkProject;
    hot: boolean;
    onHot: (_value: boolean) => void;
}) {
    const router = useRouter();
    const root = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLDivElement>(null);
    const [view, setView] = useState(0);
    const [cityIndex, setCityIndex] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [visible, setVisible] = useState(false);
    const [reduce, setReduce] = useState(false);
    const [narrow, setNarrow] = useState(false);
    const [size, setSize] = useState({ w: 0, h: 0 });
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

    useEffect(() => {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const narrowQuery = window.matchMedia('(max-width: 900px)');
        const applyMotion = () => setReduce(motion.matches);
        const applyNarrow = () => setNarrow(narrowQuery.matches);
        applyMotion();
        applyNarrow();
        motion.addEventListener('change', applyMotion);
        narrowQuery.addEventListener('change', applyNarrow);
        const node = root.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
        observer.observe(node);
        return () => {
            motion.removeEventListener('change', applyMotion);
            narrowQuery.removeEventListener('change', applyNarrow);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (reduce || !playing || !visible) return;
        const timer = window.setTimeout(() => setView((v) => (v + 1) % VIEWS.length), 3200);
        return () => window.clearTimeout(timer);
    }, [view, playing, visible, reduce]);

    const measure = () => {
        const rect = frame.current?.getBoundingClientRect();
        if (rect) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    };

    const activeCity = CITIES[cityIndex] ?? CITIES[0];

    return (
        <div className="media-col" ref={root}>
            <p className="figcap">
                <GlitchText text={`Fig. ${project.index} — ${project.title}`} play={hot} />
            </p>
            <div className="media-wrap">
                <div
                    ref={frame}
                    role="region"
                    aria-label={`${project.title} interactive app showcase`}
                    tabIndex={0}
                    className={`media-frame browser-frame${hot ? ' is-hot' : ''}`}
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
                        onHot(true);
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
                        onHot(false);
                        setTilt({ rx: 0, ry: 0 });
                    }}
                    onClick={(event) => {
                        if ((event.target as HTMLElement | null)?.closest('button, a')) return;
                        router.push(`/work/${project.slug}`);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            setView((v) => (v + 1) % VIEWS.length);
                        }
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            setView((v) => (v - 1 + VIEWS.length) % VIEWS.length);
                        }
                        if (event.key === 'Enter') {
                            router.push(`/work/${project.slug}`);
                        }
                    }}
                >
                    <div className="browser-chrome">
                        <div className="browser-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>
                        <span className="browser-url mono-xs">tarang4all.vercel.app</span>
                        <div className="browser-tabs" role="tablist" aria-label="Project views">
                            {VIEWS.map((label, idx) => (
                                <button
                                    key={label}
                                    type="button"
                                    role="tab"
                                    aria-selected={view === idx}
                                    className={`browser-tab mono-xs${view === idx ? ' is-active' : ''}`}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setView(idx);
                                    }}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="browser-stage">
                        {view === 0 ? (
                            <div className="browser-shot">
                                <Image
                                    src={project.cover}
                                    alt={project.coverAlt}
                                    fill
                                    sizes="640px"
                                    style={{ objectPosition: 'center center' }}
                                />
                            </div>
                        ) : null}

                        {view === 1 ? (
                            <div className="browser-spectrum">
                                <div className="spectrum-cities">
                                    {CITIES.map((node, idx) => (
                                        <button
                                            key={node.city}
                                            type="button"
                                            className={`city-pill mono-xs${cityIndex === idx ? ' is-active' : ''}`}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setCityIndex(idx);
                                            }}
                                        >
                                            {node.city}
                                        </button>
                                    ))}
                                </div>
                                <div className="city-story">
                                    <span className="mono-xs" style={{ color: 'var(--lavender)' }}>
                                        {activeCity.region}
                                    </span>
                                    <h4>{activeCity.focus}</h4>
                                    <p>{activeCity.summary}</p>
                                </div>
                                <div className="spectrum-bars" aria-hidden="true">
                                    {activeCity.wave.map((height, idx) => (
                                        <span key={idx} style={{ height: `${height}%`, opacity: idx % 3 === 0 ? 0.95 : 0.52 }} />
                                    ))}
                                </div>
                            </div>
                        ) : null}

                        {view === 2 ? (
                            <div className="browser-pipeline">
                                {PIPELINE_STEPS.map((item) => (
                                    <div key={item.step} className="pipeline-step">
                                        <span className="pipeline-num mono-xs">{item.step}</span>
                                        <div>
                                            <strong>{item.name}</strong>
                                            <p>{item.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : null}
                    </div>

                    <p className="flow-caption">{`${project.title} / ${VIEWS[view]}`}</p>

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
