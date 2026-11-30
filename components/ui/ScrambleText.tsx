'use client';

import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%*';

export function ScrambleText({
    text,
    className,
    active = false,
}: {
    text: string;
    className?: string;
    active?: boolean;
}) {
    const reduced = useReducedMotion();
    const [shown, setShown] = useState(text);

    useEffect(() => {
        if (!active || reduced) {
            setShown(text);
            return;
        }
        const chars = text.split('');
        let frame = 0;
        const total = 12;
        const timer = window.setInterval(() => {
            frame += 1;
            const reveal = Math.floor((frame / total) * chars.length);
            setShown(
                chars
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < reveal) return char;
                        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? char;
                    })
                    .join(''),
            );
            if (frame >= total) {
                window.clearInterval(timer);
                setShown(text);
            }
        }, 40);
        return () => window.clearInterval(timer);
    }, [active, reduced, text]);

    return (
        <span className={cn('inline-block', className)}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">{shown}</span>
        </span>
    );
}
