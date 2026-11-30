'use client';

import { EMAIL, MAILTO, SOCIALS } from '@/lib/data/socials';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
    { id: 'email', label: 'Email', handle: EMAIL, href: MAILTO, copyValue: EMAIL, external: false },
    ...SOCIALS.map((item) => ({
        id: item.label,
        label: item.label,
        handle: item.handle,
        href: item.href,
        copyValue: item.label === 'Discord' ? 'chetx27' : undefined,
        external: true,
    })),
];

function ticketPath(w: number, h: number) {
    const r = Math.min(26, w * 0.028);
    const n = Math.min(20, w * 0.022);
    const p = w * 0.758;

    return [
        `M ${r} 0`,
        `L ${p - n} 0`,
        `A ${n} ${n} 0 0 0 ${p + n} 0`,
        `L ${w - r} 0`,
        `A ${r} ${r} 0 0 0 ${w} ${r}`,
        `L ${w} ${h - r}`,
        `A ${r} ${r} 0 0 0 ${w - r} ${h}`,
        `L ${p + n} ${h}`,
        `A ${n} ${n} 0 0 0 ${p - n} ${h}`,
        `L ${r} ${h}`,
        `A ${r} ${r} 0 0 0 0 ${h - r}`,
        `L 0 ${r}`,
        `A ${r} ${r} 0 0 0 ${r} 0`,
        'Z',
    ].join(' ');
}

export function Contact() {
    const ticket = useRef<HTMLDivElement>(null);
    const [path, setPath] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        const node = ticket.current;
        if (!node) return;
        const measure = () => {
            const rect = node.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) setPath(ticketPath(rect.width, rect.height));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const copy = async (id: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedId(id);
            window.setTimeout(() => setCopiedId(null), 1800);
        } catch {
            setCopiedId(null);
        }
    };

    return (
        <section id="contact" data-surface="ink" className="surface-ink section" aria-labelledby="contact-title">
            <div className="shell flex justify-center">
                <div
                    ref={ticket}
                    className="relative w-full max-w-[960px] text-[#EDECF1]"
                    style={{
                        clipPath: path ? `path('${path}')` : undefined,
                        background: '#140C23',
                        boxShadow: 'inset 0 0 0 1px rgba(237, 236, 241, 0.16)',
                    }}
                >
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            backgroundImage:
                                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
                            mixBlendMode: 'soft-light',
                        }}
                    />
                    <div className="relative z-[1] flex min-h-[520px] sm:min-h-[580px]">
                        <div className="flex min-w-0 flex-1 flex-col px-6 py-8 sm:px-12 sm:py-12 md:px-14 md:py-14">
                            <p className="text-[11px] uppercase tracking-[0.28em] text-[#EDECF1]/60">Portfolio · General admission</p>
                            <h2 id="contact-title" className="mt-6 font-anton text-[clamp(2.6rem,8vw,5.5rem)] lowercase leading-[0.92] text-[#B4A1FB]">
                                connect with me.
                            </h2>
                            <ul className="mt-8 space-y-3 sm:mt-12 sm:space-y-4">
                                {LINKS.map((link) => (
                                    <li
                                        key={link.id}
                                        className="grid grid-cols-[72px_1fr_auto] items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-sm sm:grid-cols-[96px_1fr_auto] sm:px-5"
                                    >
                                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B4A1FB]">{link.label}</span>
                                        <span className="truncate text-sm font-medium sm:text-base" title={link.handle}>
                                            {link.handle}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            {link.copyValue ? (
                                                <button
                                                    type="button"
                                                    onClick={() => copy(link.id, link.copyValue as string)}
                                                    className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#EDECF1]"
                                                    aria-label={`Copy ${link.label}`}
                                                >
                                                    {copiedId === link.id ? <Check size={15} /> : <Copy size={15} />}
                                                </button>
                                            ) : null}
                                            <a
                                                href={link.href}
                                                target={link.external ? '_blank' : undefined}
                                                rel={link.external ? 'noreferrer noopener' : undefined}
                                                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#EDECF1]"
                                                aria-label={`Open ${link.label}`}
                                            >
                                                <ArrowUpRight size={15} />
                                            </a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-auto pt-8 text-[11px] uppercase tracking-[0.2em] text-[#EDECF1]/60">Chethana G · Bengaluru · 2026</p>
                        </div>
                        <div className="relative w-[18%] min-w-[64px] shrink-0 sm:w-[22%] sm:min-w-[100px]">
                            <div className="absolute inset-y-6 left-0 border-l border-dashed border-[#B4A1FB]/40" />
                            <div className="flex h-full items-center justify-center py-8 text-sm font-medium uppercase tracking-[0.14em] text-[#B4A1FB] [writing-mode:vertical-rl] sm:text-base">
                                Admit one
                            </div>
                            <span className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[clamp(2rem,6vw,5rem)] font-bold tabular-nums tracking-[-0.04em] text-[#B4A1FB]/25 [writing-mode:vertical-rl]">
                                2026
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
