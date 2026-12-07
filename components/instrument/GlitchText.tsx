'use client';

import { useEffect, useState } from 'react';

const GLYPHS = '+<>/*#0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function GlitchText({
    text,
    play = false,
    className,
    speed = 26,
}: {
    text: string;
    play?: boolean;
    className?: string;
    speed?: number;
}) {
    const [shown, setShown] = useState(text);

    useEffect(() => {
        if (!play) {
            setShown(text);
            return;
        }
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setShown(text);
            return;
        }
        let frame = 0;
        const started = performance.now();
        const tick = (now: number) => {
            const resolved = Math.min(text.length, Math.floor((now - started) / speed));
            setShown(
                text
                    .split('')
                    .map((char, index) => {
                        if (char === ' ' || char === '.' || char === '—' || char === '-' || char === '/') return char;
                        if (index < resolved) return text[index];
                        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                    })
                    .join(''),
            );
            if (resolved < text.length) {
                frame = window.requestAnimationFrame(tick);
            } else {
                setShown(text);
            }
        };
        frame = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(frame);
    }, [play, speed, text]);

    return (
        <span className={className} data-text={text}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">{shown}</span>
        </span>
    );
}
