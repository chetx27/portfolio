'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type ScribbleKind = 'x' | 'loop' | 'underline' | 'circle';

const PATHS: Record<ScribbleKind, string[]> = {
    x: ['M8 12c12 8 22 20 58 54', 'M62 10C46 28 30 44 12 66'],
    loop: ['M8 36c8-28 48-30 52-2 4 28-24 40-42 18-10-12 2-34 22-24'],
    underline: ['M2 16c28 10 58-8 96 6'],
    circle: ['M38 8c18 2 30 16 26 32-6 18-28 28-42 16C8 42 14 14 38 8'],
};

export function Scribble({
    kind,
    className,
    trigger = true,
}: {
    kind: ScribbleKind;
    className?: string;
    trigger?: boolean;
}) {
    const ref = useRef<SVGSVGElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const paths = [...node.querySelectorAll('path')];
        if (reduced) {
            paths.forEach((path) => path.style.setProperty('stroke-dashoffset', '0'));
            return;
        }
        if (!trigger) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                paths.forEach((path) => path.style.setProperty('stroke-dashoffset', '0'));
                observer.disconnect();
            },
            { threshold: 0.4 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [reduced, trigger]);

    return (
        <svg
            ref={ref}
            viewBox="0 0 80 80"
            className={cn('h-16 w-16', className)}
            aria-hidden="true"
            fill="none"
        >
            {PATHS[kind].map((d) => (
                <path
                    key={d}
                    d={d}
                    pathLength={1}
                    stroke="var(--signal)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    style={{
                        strokeDasharray: 1,
                        strokeDashoffset: reduced ? 0 : 1,
                        transition: 'stroke-dashoffset 700ms var(--ease-out)',
                    }}
                />
            ))}
        </svg>
    );
}
