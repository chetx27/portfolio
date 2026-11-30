'use client';

import { cn } from '@/lib/utils';
import { useRef, type ReactNode } from 'react';
import { useIsFinePointer } from '@/hooks/useIsFinePointer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const fine = useIsFinePointer();
    const reduced = useReducedMotion();

    return (
        <span
            ref={ref}
            className={cn('inline-flex', className)}
            onMouseMove={(event) => {
                if (!fine || reduced || !ref.current) return;
                const rect = ref.current.getBoundingClientRect();
                const dx = event.clientX - (rect.left + rect.width / 2);
                const dy = event.clientY - (rect.top + rect.height / 2);
                const dist = Math.hypot(dx, dy);
                if (dist > 80 || dist === 0) {
                    ref.current.style.transform = 'translate(0px, 0px)';
                    return;
                }
                const pull = 12 * (1 - dist / 80);
                ref.current.style.transform = `translate(${(dx / dist) * pull}px, ${(dy / dist) * pull}px)`;
            }}
            onMouseLeave={() => {
                if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
            }}
        >
            {children}
        </span>
    );
}
