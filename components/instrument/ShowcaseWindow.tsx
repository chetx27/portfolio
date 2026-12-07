'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import type { WorkProject } from '@/content/work';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type CityNode = {
    city: string;
    freq: string;
    snr: string;
    status: string;
    bars: number[];
};

const CITIES: CityNode[] = [
    { city: 'Bengaluru', freq: '91.9 MHz', snr: '34.2 dB', status: 'LOCKED', bars: [34, 62, 48, 88, 72, 45, 92, 58, 66, 40, 82, 54] },
    { city: 'Mumbai', freq: '98.3 MHz', snr: '31.8 dB', status: 'ANOMALY', bars: [42, 74, 96, 68, 52, 84, 90, 44, 70, 86, 60, 48] },
    { city: 'New Delhi', freq: '104.0 MHz', snr: '29.5 dB', status: 'LOCKED', bars: [28, 50, 64, 46, 78, 55, 62, 38, 72, 58, 44, 66] },
    { city: 'Chennai', freq: '93.5 MHz', snr: '33.1 dB', status: 'LOCKED', bars: [40, 56, 72, 60, 82, 48, 68, 76, 52, 64, 74, 46] },
];

const ALERTS = [
    { time: 'LIVE', city: 'Mumbai // RX-02', note: 'Carrier drift detected on 98.3 MHz (+14 kHz offset)' },
    { time: '02m', city: 'Bengaluru // RX-01', note: 'Band sweep completed · 47 receivers reporting nominal' },
    { time: '07m', city: 'New Delhi // RX-04', note: 'ML pattern match: harmonic spur classified & logged' },
];

const VIEWS = ['Signal Map', 'Spectrum', 'AI Alerts'] as const;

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
        const timer = window.setTimeout(() => setView((v) => (v + 1) % VIEWS.length), 3000);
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
                        if ((event.target as HTMLElement | null)?.closest('button')) return;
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
                        <span className="browser-url mono-xs">tarang4all.vercel.app // {VIEWS[view]}</span>
                        <div className="browser-tabs" role="tablist" aria-label="Dashboard views">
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
                                            <span>{node.city}</span>
                                            <span>{node.freq}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className="spectrum-readout">
                                    <div>
                                        <span className="mono-xs">ACTIVE NODE</span>
                                        <strong>{activeCity.city}</strong>
                                    </div>
                                    <div>
                                        <span className="mono-xs">CENTER FREQ</span>
                                        <strong>{activeCity.freq}</strong>
                                    </div>
                                    <div>
                                        <span className="mono-xs">SIGNAL / NOISE</span>
                                        <strong>{activeCity.snr}</strong>
                                    </div>
                                    <div>
                                        <span className="mono-xs">STATE</span>
                                        <strong className="is-accent">{activeCity.status}</strong>
                                    </div>
                                </div>
                                <div className="spectrum-bars" aria-hidden="true">
                                    {activeCity.bars.map((height, idx) => (
                                        <span key={idx} style={{ height: `${height}%`, opacity: idx % 3 === 0 ? 0.95 : 0.55 }} />
                                    ))}
                                </div>
                            </div>
                        ) : null}

                        {view === 2 ? (
                            <div className="browser-alerts">
                                <div className="alerts-head mono-xs">
                                    <span>ML PATTERN LAYER // 47 RECEIVERS ONLINE</span>
                                    <span className="is-accent">STREAMING</span>
                                </div>
                                <div className="alerts-list">
                                    {ALERTS.map((alert) => (
                                        <div key={alert.city} className="alert-item">
                                            <span className="alert-time mono-xs">{alert.time}</span>
                                            <div>
                                                <strong className="mono-xs">{alert.city}</strong>
                                                <p>{alert.note}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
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
