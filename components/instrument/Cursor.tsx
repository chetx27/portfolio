'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Cursor() {
    const ref = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        if (!node || reduced) return;
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
        if (!fine.matches) return;
        node.classList.add('is-on');
        let x = 0;
        let y = 0;
        let cx = 0;
        let cy = 0;
        let label = '';
        let down = false;
        let frame = 0;
        const loop = () => {
            cx += (x - cx) * 0.18;
            cy += (y - cy) * 0.18;
            const scale = down ? 0.85 : 1;
            node.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${scale})`;
            frame = window.requestAnimationFrame(loop);
        };
        const move = (event: PointerEvent) => {
            x = event.clientX;
            y = event.clientY;
            const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
            const next = target?.dataset.cursor ?? '';
            if (next !== label) {
                label = next;
                node.textContent = next;
                node.classList.toggle('is-label', Boolean(next));
            }
        };
        const leave = () => node.classList.remove('is-on');
        const enter = () => node.classList.add('is-on');
        const press = () => {
            down = true;
        };
        const release = () => {
            down = false;
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerdown', press);
        window.addEventListener('pointerup', release);
        document.addEventListener('mouseleave', leave);
        document.addEventListener('mouseenter', enter);
        frame = window.requestAnimationFrame(loop);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerdown', press);
            window.removeEventListener('pointerup', release);
            document.removeEventListener('mouseleave', leave);
            document.removeEventListener('mouseenter', enter);
        };
    }, [reduced]);

    return <div ref={ref} className="cursor" aria-hidden="true" />;
}
