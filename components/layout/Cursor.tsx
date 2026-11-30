'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';
import { useIsFinePointer } from '@/hooks/useIsFinePointer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Cursor() {
    const ref = useRef<HTMLDivElement>(null);
    const fine = useIsFinePointer();
    const reduced = useReducedMotion();
    const [mode, setMode] = useState<'idle' | 'hot' | 'view'>('idle');
    const [ink, setInk] = useState(true);

    useEffect(() => {
        if (!fine || reduced) return;
        const node = ref.current;
        if (!node) return;
        let x = 0;
        let y = 0;
        let cx = 0;
        let cy = 0;
        let frame = 0;
        const move = (event: MouseEvent) => {
            x = event.clientX;
            y = event.clientY;
            const target = event.target as HTMLElement | null;
            const surface = target?.closest('[data-surface]')?.getAttribute('data-surface');
            setInk(surface !== 'paper' && surface !== 'acid');
            if (target?.closest('[data-cursor="view"]')) setMode('view');
            else if (target?.closest('a, button')) setMode('hot');
            else setMode('idle');
        };
        const loop = () => {
            cx += (x - cx) * 0.22;
            cy += (y - cy) * 0.22;
            node.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
            frame = window.requestAnimationFrame(loop);
        };
        window.addEventListener('mousemove', move);
        frame = window.requestAnimationFrame(loop);
        return () => {
            window.removeEventListener('mousemove', move);
            window.cancelAnimationFrame(frame);
        };
    }, [fine, reduced]);

    if (!fine || reduced) return null;

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn(
                'pointer-events-none fixed left-0 top-0 z-[75] hidden items-center justify-center bg-acid md:flex',
                mode === 'view' ? 'h-[72px] w-[72px] rounded-pill' : 'h-2.5 w-2.5',
                mode === 'hot' && 'scale-150',
                ink && 'mix-blend-difference',
            )}
        >
            {mode === 'view' ? <span className="meta text-ink-0">View</span> : null}
        </div>
    );
}
