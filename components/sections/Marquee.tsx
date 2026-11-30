'use client';

import { PixelIcon } from '@/components/ui/PixelIcon';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useEffect, useRef } from 'react';

const ITEMS = ['Computer vision', 'Signal processing', 'Geospatial AI', 'Web3', 'Full stack', 'Open source'];

export function Marquee() {
    const track = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const node = track.current;
        if (!node || reduced) return;
        let x = 0;
        let last = performance.now();
        let frame = 0;
        let paused = false;
        const loop = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const boost = Number(document.documentElement.style.getPropertyValue('--scroll-v') || '0');
            const dir = document.documentElement.dataset.scrollDir === 'up' ? -1 : 1;
            const speed = 60 * (1 + Math.min(2, boost));
            if (!paused) x += dir * speed * dt;
            const width = node.scrollWidth / 2;
            if (width > 0) {
                x = ((x % width) + width) % width;
                node.style.transform = `translateX(${-x}px)`;
            }
            frame = window.requestAnimationFrame(loop);
        };
        const pause = () => {
            paused = true;
        };
        const play = () => {
            paused = false;
        };
        node.addEventListener('mouseenter', pause);
        node.addEventListener('mouseleave', play);
        frame = window.requestAnimationFrame(loop);
        return () => {
            window.cancelAnimationFrame(frame);
            node.removeEventListener('mouseenter', pause);
            node.removeEventListener('mouseleave', play);
        };
    }, [reduced]);

    const row = (
        <div className="flex items-center gap-8 pr-8">
            {ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-8">
                    <span className="display text-[clamp(2rem,5vw,4.5rem)]">{item}</span>
                    <PixelIcon name="smiley" cycle className="h-8 w-8" />
                </span>
            ))}
        </div>
    );

    return (
        <section id="marquee" data-surface="acid" className="surface-acid overflow-hidden border-y border-ink-0 py-4 text-ink-0">
            <div ref={track} className="flex w-max">
                {row}
                <div aria-hidden="true">{row}</div>
            </div>
        </section>
    );
}
