'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import type { WorkProject } from '@/content/work';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type CardId = 'storefront' | 'whatsapp' | 'currency' | 'bakery' | 'api' | 'mobile';

const CARDS: Array<{ id: CardId; label: string }> = [
    { id: 'storefront', label: 'Storefront' },
    { id: 'whatsapp', label: 'WhatsApp Flow' },
    { id: 'currency', label: '5 Currencies' },
    { id: 'bakery', label: "Nitara's Bakes" },
    { id: 'api', label: 'Enquiry API' },
    { id: 'mobile', label: 'Mobile Shells' },
];

function CardScene({ id, project }: { id: CardId; project: WorkProject }) {
    if (id === 'storefront') {
        return (
            <div className="flow-face flow-face-photo">
                <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    sizes="240px"
                    style={{ objectPosition: '50% 20%' }}
                />
                <div className="flow-ui-tag mono-xs">STOREFRONT</div>
            </div>
        );
    }

    if (id === 'whatsapp') {
        return (
            <div className="flow-face flow-ui flow-ui-wa">
                <span className="flow-ui-tag mono-xs">WHATSAPP BASKET</span>
                <div className="flow-ui-bubble">
                    <p>Hi TheRootFood, I&apos;d like to order:</p>
                    <ul>
                        <li>2x Raw Forest Honey</li>
                        <li>1x Pasture Farm Eggs</li>
                        <li>1x Dark Walnut Brownie</li>
                    </ul>
                </div>
                <div className="flow-ui-cta mono-xs">SEND ENQUIRY →</div>
            </div>
        );
    }

    if (id === 'currency') {
        return (
            <div className="flow-face flow-ui flow-ui-currency">
                <span className="flow-ui-tag mono-xs">MULTI-CURRENCY</span>
                <div className="flow-ui-curr-list">
                    <span className="is-on">₹ INR</span>
                    <span>$ USD</span>
                    <span>€ EUR</span>
                    <span>£ GBP</span>
                    <span>د.إ AED</span>
                </div>
                <p className="flow-ui-note">Farm catalog adapts live; bakery stays in rupees.</p>
            </div>
        );
    }

    if (id === 'bakery') {
        return (
            <div className="flow-face flow-ui flow-ui-bakery">
                <span className="flow-ui-tag mono-xs">NITARA&apos;S BAKES</span>
                <div className="flow-ui-bakery-card">
                    <strong>Cakes &amp; Brownies</strong>
                    <span>Separate kitchen dispatch</span>
                </div>
                <p className="flow-ui-note">Dedicated WhatsApp routing for celebration bakes.</p>
            </div>
        );
    }

    if (id === 'api') {
        return (
            <div className="flow-face flow-ui flow-ui-api">
                <span className="flow-ui-tag mono-xs">ENQUIRY API</span>
                <div className="flow-ui-stack">
                    <span>01. Zod Schema Check</span>
                    <span>02. Upstash Rate Limit</span>
                    <span>03. Resend Retry Queue</span>
                </div>
                <p className="flow-ui-note">Zero lost orders with bot protection.</p>
            </div>
        );
    }

    return (
        <div className="flow-face flow-ui flow-ui-mobile">
            <span className="flow-ui-tag mono-xs">CAPACITOR</span>
            <div className="flow-ui-phone">
                <div className="flow-ui-notch" />
                <strong>TheRootFood</strong>
                <span>iOS &amp; Android Shells</span>
            </div>
            <p className="flow-ui-note">Native wrappers shipped from the web codebase.</p>
        </div>
    );
}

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

    const shift = (step: number) => setActive((value) => Math.min(CARDS.length - 1, Math.max(0, value + step)));
    const shownIndex = focus ?? active;
    const shownLabel = CARDS[shownIndex]?.label ?? 'Storefront';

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
                    {CARDS.map((card, index) => {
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
                                <CardScene id={card.id} project={project} />
                            </figure>
                        );
                    })}
                </div>

                <div className="flow-footer">
                    <p className="flow-caption">{shownLabel}</p>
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
                            disabled={active === CARDS.length - 1}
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
