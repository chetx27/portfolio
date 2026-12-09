'use client';

import Image from 'next/image';
import { useState } from 'react';

type ServiceRow = {
    num: string;
    title: string;
    description: string;
    tags: string;
    href: string;
    previewTitle: string;
    previewSubtitle: string;
    image?: string;
    tone: string;
};

const SERVICES: ServiceRow[] = [
    {
        num: '01',
        title: 'FULL-STACK & WEB DEV',
        description: 'End-to-end web apps, fast frontends, APIs, and responsive systems shipped cleanly to production.',
        tags: 'NEXT.JS, REACT, TYPESCRIPT, TAILWIND',
        href: '#work',
        previewTitle: 'TheRootFood.com',
        previewSubtitle: 'NEXT.JS · ENQUIRY STOREFRONT',
        image: '/projects/long/rootfood-laptop.png',
        tone: '#173729',
    },
    {
        num: '02',
        title: 'AI & COMPUTER VISION',
        description: 'Real-time webcam pipelines, signal monitoring, and ML-assisted tools engineered for practical use.',
        tags: 'PYTHON, OPENCV, MEDIAPIPE, SIGNAL ML',
        href: '#project-trinetraai',
        previewTitle: 'TrinetraAI',
        previewSubtitle: 'OPENCV · 21-PT HAND TRACKING',
        image: '/projects/long/trinetraai.png',
        tone: '#120e1e',
    },
    {
        num: '03',
        title: 'VIDEO EDITING & REELS',
        description: 'Beat-synced cuts, stage storytelling, pacing, and color grading across TEDxCITBengaluru and fest reels.',
        tags: 'TEDX MEDIA TEAM, PACING, COLOR GRADE, REELS',
        href: '#editing',
        previewTitle: 'TEDx & Fest Cuts',
        previewSubtitle: 'PACING · COLOR · 24 FPS REELS',
        image: '/memories/01-chiguru.webp',
        tone: '#1e1330',
    },
    {
        num: '04',
        title: 'MEDIA & CONTENT LEAD',
        description: 'Content direction, visual storytelling, and developer event coverage as Media Content Lead at GDG CIT.',
        tags: 'GDG CIT, CONTENT STRATEGY, VISUAL DIRECTION',
        href: '#experience',
        previewTitle: 'GDG CIT Media',
        previewSubtitle: 'CONTENT LEAD · SPEAKER STORIES',
        image: '/memories/06-gdg-team.webp',
        tone: '#101828',
    },
    {
        num: '05',
        title: 'UI/UX & INTERACTIVE MOTION',
        description: 'High-craft web interfaces, scroll choreography, and responsive design systems across desktop and mobile.',
        tags: 'FIGMA, GSAP, LENIS, CSS MOTION',
        href: '#work',
        previewTitle: 'tarang4all',
        previewSubtitle: 'SIGNAL DASHBOARD · UI SYSTEM',
        image: '/projects/long/tarang4all.png',
        tone: '#1b1428',
    },
];

export function Practice() {
    const [hovered, setHovered] = useState<number | null>(null);
    const [tilt, setTilt] = useState(-4);

    return (
        <section id="practice" className="chapter practice-chapter" aria-label="What I do">
            <div className="practice-head">
                <div>
                    <div className="kicker">
                        <span className="kicker-box">03</span>
                        <span>What I do</span>
                    </div>
                    <h2 className="display" style={{ marginTop: 18 }}>
                        WHAT I DO<span className="work-dot" aria-hidden="true" />
                    </h2>
                </div>
                <p className="practice-lede">
                    AI, Web3, full stack engineering, and media direction — everything I build, edit, and ship across tech and creative teams.
                </p>
            </div>

            <div className="practice-list">
                {SERVICES.map((service, index) => {
                    const active = hovered === index;
                    return (
                        <a
                            key={service.title}
                            href={service.href}
                            className={`service-row${active ? ' is-active' : ''}`}
                            data-selbox
                            data-sel-padx="4"
                            data-sel-pady="2"
                            onPointerEnter={() => setHovered(index)}
                            onPointerMove={(event) => {
                                const rect = event.currentTarget.getBoundingClientRect();
                                const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
                                setTilt(Number((-4 + nx * 8).toFixed(2)));
                            }}
                            onPointerLeave={() => {
                                setHovered((prev) => (prev === index ? null : prev));
                                setTilt(-4);
                            }}
                            onFocus={() => setHovered(index)}
                            onBlur={() => setHovered((prev) => (prev === index ? null : prev))}
                        >
                            <span className="service-num mono-xs">{service.num}</span>
                            <h3 className="service-title">{service.title}</h3>
                            <div className="service-meta">
                                <p>{service.description}</p>
                                <span className="service-tags mono-xs">{service.tags}</span>
                            </div>
                            <span className="service-arrow" aria-hidden="true">
                                ↗
                            </span>

                            <div
                                className="service-preview"
                                style={{
                                    background: service.tone,
                                    transform: active
                                        ? `translateY(-50%) rotate(${tilt}deg) scale(1)`
                                        : 'translateY(-44%) rotate(-8deg) scale(0.9)',
                                }}
                                aria-hidden="true"
                            >
                                {service.image ? (
                                    <Image src={service.image} alt="" fill sizes="220px" />
                                ) : (
                                    <div className="service-preview-card">
                                        <span className="mono-xs">{`${service.num} // MEDIA`}</span>
                                        <strong>{service.previewTitle}</strong>
                                    </div>
                                )}
                                <div className="service-preview-foot">
                                    <strong>{service.previewTitle}</strong>
                                    <span className="mono-xs">{service.previewSubtitle}</span>
                                </div>
                            </div>
                        </a>
                    );
                })}
            </div>
        </section>
    );
}
