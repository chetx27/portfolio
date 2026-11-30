'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function hash(n: number): number {
    const value = Math.sin(n * 127.1) * 43758.5453;
    return (value - Math.floor(value)) * 2 - 1;
}

function noise(x: number): number {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return hash(i) * (1 - u) + hash(i + 1) * u;
}

export function TraceCanvas() {
    const ref = useRef<HTMLCanvasElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context) return;
        let frame = 0;
        let running = true;
        const pointer = { x: -1, speed: 0, target: 0, last: 0 };
        const start = performance.now();

        const resize = () => {
            const ratio = Math.min(2, window.devicePixelRatio || 1);
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            canvas.width = Math.max(1, Math.floor(width * ratio));
            canvas.height = Math.max(1, Math.floor(height * ratio));
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };
        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(canvas);

        const draw = (now: number) => {
            if (!running) return;
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            const t = (now - start) / 1000;
            pointer.speed += (pointer.target - pointer.speed) * 0.08;
            pointer.target *= 0.96;
            context.clearRect(0, 0, width, height);
            context.beginPath();
            context.lineWidth = 1.25;
            context.strokeStyle = '#14130f';
            const center = height / 2;
            const headX = pointer.x < 0 ? width - 8 : pointer.x;
            let headY = center;
            for (let x = 0; x <= width; x += 2) {
                const nx = x / width;
                const wave = 0.55 * Math.sin(2 * Math.PI * (nx * 2.1 + t * 0.05)) + 0.3 * Math.sin(2 * Math.PI * (nx * 5.3 - t * 0.08)) + 0.15 * noise(nx * 3 + t * 0.2);
                const sigma = width * 0.14;
                const dx = pointer.x < 0 ? width : pointer.x - x;
                const bump = pointer.x < 0 ? 0 : Math.exp(-(dx * dx) / (2 * sigma * sigma)) * Math.min(38, pointer.speed * 18);
                const amp = (reduced ? 6 : 6 + bump);
                const y = center + amp * wave;
                if (x === 0) context.moveTo(x, y);
                else context.lineTo(x, y);
                if (Math.abs(x - headX) < 2) headY = y;
            }
            context.stroke();
            if (!reduced) {
                context.beginPath();
                context.fillStyle = '#e8410f';
                context.arc(headX, headY, 3, 0, Math.PI * 2);
                context.fill();
            }
            frame = window.requestAnimationFrame(draw);
        };

        const onMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const next = event.clientX - rect.left;
            pointer.target = Math.min(40, Math.abs(next - pointer.last) * 2);
            pointer.last = next;
            if (next >= 0 && next <= rect.width) pointer.x = next;
        };
        const onLeave = () => {
            pointer.x = -1;
        };
        const visibility = () => {
            running = document.visibilityState === 'visible';
            if (running) frame = window.requestAnimationFrame(draw);
        };
        const seen = new IntersectionObserver(([entry]) => {
            running = Boolean(entry?.isIntersecting) && document.visibilityState === 'visible';
            if (running) frame = window.requestAnimationFrame(draw);
            else window.cancelAnimationFrame(frame);
        });
        seen.observe(canvas);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerleave', onLeave);
        document.addEventListener('visibilitychange', visibility);
        if (reduced) {
            draw(start);
            window.cancelAnimationFrame(frame);
        } else {
            frame = window.requestAnimationFrame(draw);
        }
        return () => {
            window.cancelAnimationFrame(frame);
            observer.disconnect();
            seen.disconnect();
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerleave', onLeave);
            document.removeEventListener('visibilitychange', visibility);
        };
    }, [reduced]);

    return <canvas ref={ref} className="trace" aria-hidden="true" role="presentation" />;
}
