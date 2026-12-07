'use client';

import { forwardRef, useEffect, useRef } from 'react';

const TOOLS = [
    { name: 'Cursor' },
    { name: 'Gemini' },
    { name: 'OpenAI' },
    { name: 'Claude' },
    { name: 'Next.js' },
    { name: 'React' },
    { name: 'Python' },
    { name: 'Figma' },
] as const;

const SPOTS = [
    { x: -286, y: -136 },
    { x: -258, y: 4 },
    { x: -286, y: 112 },
    { x: -168, y: -64 },
    { x: 172, y: -60 },
    { x: 262, y: 8 },
    { x: 286, y: 116 },
    { x: 286, y: -136 },
] as const;

const MOBILE = [
    { x: -128, y: -156 },
    { x: -42, y: -156 },
    { x: 42, y: -156 },
    { x: 128, y: -156 },
    { x: -128, y: -72 },
    { x: -42, y: -72 },
    { x: 42, y: -72 },
    { x: 128, y: -72 },
] as const;

function Mark({ name }: { name: (typeof TOOLS)[number]['name'] }) {
    if (name === 'Cursor') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#EDECF1" d="M6 5.5 26 15.2l-8.2 1.8L14.2 26.5 6 5.5Z" />
            </svg>
        );
    }
    if (name === 'Gemini') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#8AB4F8" d="M16 3c.4 6.2 6.8 8.6 13 9.2-6.2.6-8.6 6.8-9.2 13-.4-6.2-6.8-8.6-13-9.2 6.2-.6 8.6-6.8 9.2-13Z" />
            </svg>
        );
    }
    if (name === 'OpenAI') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path
                    fill="none"
                    stroke="#EDECF1"
                    strokeWidth="1.7"
                    d="M16 6.2c2.4 0 4.2 1.2 5.2 3.2 2.2-.2 4.4.8 5.4 2.8 1 2 1 4.4 0 6.2-1 1.8-3 2.8-5.2 2.8-.2 2.2-1.6 4-4 4.6-2.4.6-4.8-.4-6.2-2.2-2.2.8-4.8.6-6.6-.8-1.8-1.4-2.6-3.6-2.2-5.8-1.8-1.2-2.8-3.2-2.6-5.4.2-2.2 1.6-4 3.6-4.8 0-2.4 1.6-4.4 4-5.2 2.4-.8 4.8 0 6.2 1.8.6-1.6 1.8-2.8 3.4-3.2Z"
                />
            </svg>
        );
    }
    if (name === 'Claude') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#D97757" d="M16 2.5 18.2 12 27.5 9.2 20.4 16 27.5 22.8 18.2 20 16 29.5 13.8 20 4.5 22.8 11.6 16 4.5 9.2 13.8 12 16 2.5Z" />
            </svg>
        );
    }
    if (name === 'Next.js') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="11" fill="none" stroke="#EDECF1" strokeWidth="1.6" />
                <path fill="#EDECF1" d="M10.5 23V9h2.3l6.7 10.2V9H22v14h-2.3l-6.7-10.2V23H10.5Z" />
            </svg>
        );
    }
    if (name === 'React') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="2.1" fill="#61DAFB" />
                <ellipse cx="16" cy="16" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
                <ellipse cx="16" cy="16" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 16 16)" />
                <ellipse cx="16" cy="16" rx="11" ry="4.2" fill="none" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 16 16)" />
            </svg>
        );
    }
    if (name === 'Python') {
        return (
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#3D7AAD" d="M15.6 4c-4.2 0-4 1.8-4 1.8v2.4h4.1v.8H9.2S6 8.6 6 14.2 9 18 9 18h2.2v-2.6s-.1-3.2 3.1-3.2h5.4s3-.2 3-2.8V6.2S21.2 4 15.6 4Zm-2.3 1.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                <path fill="#F7C73A" d="M16.4 28c4.2 0 4-1.8 4-1.8v-2.4h-4.1v-.8h6.5S26 23.4 26 17.8 23 14 23 14h-2.2v2.6s.1 3.2-3.1 3.2h-5.4s-3 .2-3 2.8v3.2S10.8 28 16.4 28Zm2.3-1.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="12" cy="20" r="4.2" fill="#F24E1E" />
            <circle cx="20" cy="20" r="4.2" fill="#FF7262" />
            <circle cx="12" cy="12" r="4.2" fill="#A259FF" />
            <circle cx="20" cy="12" r="4.2" fill="#1ABCFE" />
            <circle cx="16" cy="16" r="4.2" fill="#0ACF83" />
        </svg>
    );
}

export const WorkOrbit = forwardRef<HTMLDivElement>(function WorkOrbit(_, forwarded) {
    const cards = useRef<Array<HTMLDivElement | null>>([]);
    const scene = useRef<HTMLDivElement | null>(null);
    const setScene = (node: HTMLDivElement | null) => {
        scene.current = node;
        if (typeof forwarded === 'function') forwarded(node);
        else if (forwarded) forwarded.current = node;
    };

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let frame = 0;
        let running = true;
        const start = performance.now();

        const place = (now: number) => {
            const t = reduce ? 0 : (now - start) / 1000;
            const narrow = window.innerWidth < 800;
            TOOLS.forEach((_, index) => {
                const node = cards.current[index];
                if (!node) return;
                const spot = (narrow ? MOBILE : SPOTS)[index];
                const x = spot.x + Math.sin(t * 0.45 + index * 1.4) * (narrow ? 4 : 10);
                const y = spot.y + Math.cos(t * 0.36 + index * 0.9) * (narrow ? 4 : 8);
                node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                node.style.opacity = '1';
                node.style.zIndex = '3';
            });
        };

        const loop = (now: number) => {
            if (!running) return;
            place(now);
            frame = window.requestAnimationFrame(loop);
        };

        if (reduce) {
            place(0);
            return;
        }

        const node = scene.current;
        const observer = new IntersectionObserver(([entry]) => {
            running = entry.isIntersecting;
            if (running) frame = window.requestAnimationFrame(loop);
            else window.cancelAnimationFrame(frame);
        });
        if (node) observer.observe(node);
        frame = window.requestAnimationFrame(loop);

        return () => {
            running = false;
            window.cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, []);

    return (
        <div ref={setScene} className="orbit-figure" aria-hidden="true">
            <div className="orbit-stage">
                <div className="orbit-rig">
                    <img src="/chethana-cutout.png" alt="" className="orbit-cut orbit-photo" />
                    <img src="/chethana-silhouette.png" alt="" className="orbit-cut orbit-white" />
                    <div className="orbit-anchor">
                        {TOOLS.map((tool, index) => (
                            <div
                                key={tool.name}
                                className="tool-card"
                                ref={(node) => {
                                    cards.current[index] = node;
                                }}
                            >
                                <Mark name={tool.name} />
                                <span>{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
});
