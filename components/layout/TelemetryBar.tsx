'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const SECTIONS = [
    { id: 'hero', label: 'HELLO' },
    { id: 'marquee', label: 'LINE' },
    { id: 'about-me', label: 'ABOUT' },
    { id: 'selected-projects', label: 'WORK' },
    { id: 'my-experience', label: 'PROOF' },
    { id: 'music', label: 'SOUND' },
    { id: 'blog', label: 'WRITING' },
    { id: 'contact', label: 'CONTACT' },
];

function timecode(frames: number) {
    const ff = frames % 24;
    const total = Math.floor(frames / 24);
    const ss = total % 60;
    const mm = Math.floor(total / 60) % 60;
    const hh = Math.floor(total / 3600);
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

export function TelemetryBar() {
    const pathname = usePathname();
    const [frames, setFrames] = useState(0);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const start = performance.now();
        let raf = 0;
        let last = -1;
        const tick = (now: number) => {
            const next = Math.floor(((now - start) / 1000) * 24);
            if (next !== last) {
                last = next;
                setFrames(next);
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    useEffect(() => {
        if (pathname !== '/') return;
        const nodes = SECTIONS.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => Boolean(node));
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                const next = SECTIONS.findIndex((item) => item.id === visible?.target.id);
                if (next >= 0) setIndex(next);
            },
            { rootMargin: '-45% 0px -45% 0px', threshold: [0.1, 0.25] },
        );
        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [pathname]);

    const section = SECTIONS[index] ?? SECTIONS[0];
    const count = String(index + 1).padStart(2, '0');

    return (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-0" data-surface="ink">
            <div className="shell flex h-9 items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-text-2">
                <span className="tabular-nums text-text-1">{timecode(frames)}</span>
                <span className="min-w-0 truncate">
                    {pathname === '/' ? `${count} / 08  ${section.label}` : 'CASE'}
                </span>
                <span className="shrink-0">BLR 12.97N 77.59E</span>
            </div>
        </div>
    );
}
