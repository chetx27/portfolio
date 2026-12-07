'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import type { WorkProject } from '@/content/work';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type CoverCard = {
    id: string;
    tag: string;
    title: string;
    metric: string;
    detail: string;
    crop: string;
    tone: string;
};

const ROOTFOOD_CARDS: CoverCard[] = [
    {
        id: 'storefront',
        tag: '01 // HERO',
        title: 'Farm & Bakery',
        metric: 'Grown on our farm. Baked with love.',
        detail: 'Dual-kitchen storefront built with Next.js 16 & React 19',
        crop: '50% 18%',
        tone: '#1b4332',
    },
    {
        id: 'basket',
        tag: '02 // ENQUIRY',
        title: 'WhatsApp Basket',
        metric: '0% online checkout',
        detail: 'Shoppers assemble a basket and send a formatted WhatsApp order',
        crop: '48% 50%',
        tone: '#142c22',
    },
    {
        id: 'currency',
        tag: '03 // PRICING',
        title: '5 Currencies',
        metric: 'INR · USD · EUR · GBP · AED',
        detail: 'Live currency switcher for farm produce while bakery stays in INR',
        crop: '35% 46%',
        tone: '#1f362d',
    },
    {
        id: 'nitara',
        tag: '04 // BAKERY',
        title: "Nitara's Bakes",
        metric: 'Dedicated dispatch',
        detail: 'Separate routing for farm harvest and artisan cake orders',
        crop: '62% 46%',
        tone: '#291c28',
    },
    {
        id: 'api',
        tag: '05 // BACKEND',
        title: 'Enquiry API',
        metric: 'Upstash Redis + Resend',
        detail: 'Zod-validated form pipeline with rate limiting & retry queue',
        crop: '50% 78%',
        tone: '#131826',
    },
    {
        id: 'mobile',
        tag: '06 // NATIVE',
        title: 'iOS & Android',
        metric: 'Capacitor Shells',
        detail: 'Shipped storefront wrapped for mobile distribution alongside web',
        crop: '24% 25%',
        tone: '#17231e',
    },
];

export function Coverflow({
    project,
    hot,
    onHot,
}: {
    project: WorkProject;
    hot: boolean;
    onHot: (_value: boolean) => void;
}) {
    const router = useRouter();
    const frame = useRef<HTMLDivElement>(null);
    const drag = useRef({ x: 0, moved: false });
    const [active, setActive] = useState(2);
    const [focus, setFocus] = useState<number | null>(null);
    const [narrow, setNarrow] = useState(false);
    const [size, setSize] = useState({ w: 0, h: 0 });
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

    useEffect(() => {
        const query = window.matchMedia('(max-width: 900px)');
        const apply = () => setNarrow(query.matches);
        apply();
        query.addEventListener('change', apply);
        return () => query.removeEventListener('change', apply);
    }, []);

    const measure = () => {
        const rect = frame.current?.getBoundingClientRect();
        if (rect) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    };

    const shift = (step: number) => setActive((value) => Math.min(ROOTFOOD_CARDS.length - 1, Math.max(0, value + step)));
    const shownIndex = focus ?? active;
    const shownCard = ROOTFOOD_CARDS[shownIndex] ?? ROOTFOOD_CARDS[0];

    const caption = `${project.title} / ${String(shownIndex + 1).padStart(2, '0')} of ${String(ROOTFOOD_CARDS.length).padStart(2, '0')} — ${shownCard.title}`;

    return (
        <div className="media-col">
            <p className="figcap">
                <GlitchText text={`Fig. ${project.index} — ${project.title}`} play={hot} />
            </p>
            <div
                ref={frame}
                role="region"
                aria-label={`${project.title} interactive coverflow`}
                className={`media-frame coverflow${hot ? ' is-hot' : ''}`}
                data-cursor="open"
                data-cursor-label={focus !== null && focus !== active ? 'CENTER' : 'OPEN'}
                tabIndex={0}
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
                    const cards = frame.current?.querySelectorAll<HTMLElement>('.flow-card');
                    if (!cards) return;
                    let nearest = active;
                    let best = Number.POSITIVE_INFINITY;
                    cards.forEach((card, index) => {
                        const cardRect = card.getBoundingClientRect();
                        const center = cardRect.left + cardRect.width / 2;
                        const distance = Math.abs(event.clientX - center);
                        if (distance < best) {
                            best = distance;
                            nearest = index;
                        }
                    });
                    setFocus(nearest);
                }}
                onPointerLeave={() => {
                    onHot(false);
                    setFocus(null);
                    setTilt({ rx: 0, ry: 0 });
                }}
                onPointerDown={(event) => {
                    drag.current = { x: event.clientX, moved: false };
                }}
                onPointerUp={(event) => {
                    const delta = event.clientX - drag.current.x;
                    if (Math.abs(delta) > 36) {
                        drag.current.moved = true;
                        shift(delta < 0 ? 1 : -1);
                    }
                }}
                onClick={(event) => {
                    if ((event.target as HTMLElement | null)?.closest('button')) return;
                    if (drag.current.moved) {
                        drag.current.moved = false;
                        return;
                    }
                    if (!narrow && focus !== null && focus !== active) {
                        setActive(focus);
                        return;
                    }
                    router.push(`/work/${project.slug}`);
                }}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        shift(1);
                    }
                    if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        shift(-1);
                    }
                    if (event.key === 'Enter') {
                        router.push(`/work/${project.slug}`);
                    }
                }}
            >
                <div className={narrow ? 'flow-snap' : 'flow-stage'}>
                    {ROOTFOOD_CARDS.map((card, index) => {
                        const offset = index - active;
                        const lifted = focus === index;
                        const isCenter = index === active;
                        const transform = narrow
                            ? `rotateY(${Math.max(-18, Math.min(18, offset * -8))}deg)`
                            : `translateX(${offset * 68}%) translateZ(${-Math.abs(offset) * 115 + (lifted ? 38 : 0)}px) rotateY(${offset * -28}deg) scale(${1 - Math.abs(offset) * 0.06})`;
                        const opacity = focus === null ? (isCenter ? 1 : 0.72) : lifted ? 1 : 0.44;
                        return (
                            <figure
                                key={card.id}
                                className={`flow-card${isCenter ? ' is-center' : ''}`}
                                style={{ transform, opacity, zIndex: (lifted ? 20 : 10) - Math.abs(offset) }}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    if (!isCenter) {
                                        setActive(index);
                                    } else {
                                        router.push(`/work/${project.slug}`);
                                    }
                                }}
                            >
                                <div className="flow-face" style={{ background: card.tone }}>
                                    <Image
                                        src={project.cover}
                                        alt={`${project.coverAlt}, ${card.title}`}
                                        fill
                                        sizes="240px"
                                        style={{ objectPosition: card.crop }}
                                    />
                                    <div className="flow-card-scrim" />
                                    <div className="flow-card-overlay">
                                        <span className="flow-card-tag mono-xs">{card.tag}</span>
                                        <div className="flow-card-copy">
                                            <strong>{card.title}</strong>
                                            <span className="flow-card-metric">{card.metric}</span>
                                            <p>{card.detail}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flow-reflect" aria-hidden="true" style={{ background: card.tone }}>
                                    <Image
                                        src={project.cover}
                                        alt=""
                                        fill
                                        sizes="240px"
                                        style={{ objectPosition: card.crop }}
                                    />
                                </div>
                            </figure>
                        );
                    })}
                </div>

                <div className="flow-footer">
                    <p className="flow-caption">{caption}</p>
                    <div className="flow-controls" aria-label="Coverflow navigation">
                        <button
                            type="button"
                            className="flow-btn mono-xs"
                            aria-label="Previous card"
                            onClick={(event) => {
                                event.stopPropagation();
                                shift(-1);
                            }}
                            disabled={active === 0}
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            className="flow-btn mono-xs"
                            aria-label="Next card"
                            onClick={(event) => {
                                event.stopPropagation();
                                shift(1);
                            }}
                            disabled={active === ROOTFOOD_CARDS.length - 1}
                        >
                            →
                        </button>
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
        </div>
    );
}
