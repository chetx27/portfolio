'use client';

import { useEffect, useRef, useState } from 'react';

type Particle = {
    tx: number;
    ty: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    accent: boolean;
};

export function Footer() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [clock, setClock] = useState('BLR --:--');
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const updateClock = () => {
            try {
                const formatted = new Intl.DateTimeFormat('en-IN', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }).format(new Date());
                setClock(`BLR ${formatted}`);
            } catch {
                setClock('BLR IST');
            }
        };
        updateClock();
        const timer = window.setInterval(updateClock, 30000);
        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setReduced(mq.matches);
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        if (reduced) return;
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let particles: Particle[] = [];
        let raf = 0;
        let inView = false;
        let settleAmount = 0;
        const mouse = { x: -9999, y: -9999, active: false };

        const buildParticles = () => {
            const width = Math.max(320, Math.floor(wrap.clientWidth));
            const height = Math.max(120, Math.floor(width * 0.145));
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            const off = document.createElement('canvas');
            off.width = width;
            off.height = height;
            const octx = off.getContext('2d');
            if (!octx) return;

            const fontSize = Math.floor(width * 0.128);
            octx.fillStyle = '#edecf1';
            octx.font = `900 ${fontSize}px Satoshi, Geist, sans-serif`;
            octx.textBaseline = 'middle';
            octx.textAlign = 'center';
            const text = 'CHETHANA G';
            octx.fillText(text, width * 0.485, height * 0.54);

            // Measure square dot position right after text
            const metrics = octx.measureText(text);
            const dotSize = Math.max(8, Math.round(fontSize * 0.14));
            const dotX = width * 0.485 + metrics.width / 2 + dotSize * 0.45;
            const dotY = height * 0.54 + fontSize * 0.22;

            const img = octx.getImageData(0, 0, width, height).data;
            const step = width < 640 ? 4 : 5;
            const next: Particle[] = [];

            for (let y = 0; y < height; y += step) {
                for (let x = 0; x < width; x += step) {
                    const alpha = img[(y * width + x) * 4 + 3];
                    if (alpha > 120) {
                        const scatterX = (Math.random() - 0.5) * width * 0.55;
                        const scatterY = (Math.random() - 0.5) * height * 1.8;
                        next.push({
                            tx: x,
                            ty: y,
                            x: x + scatterX,
                            y: y + scatterY,
                            vx: 0,
                            vy: 0,
                            size: width < 640 ? 2.2 : 2.8,
                            accent: false,
                        });
                    }
                }
            }

            // Lavender square accent dot
            for (let dy = 0; dy < dotSize; dy += step) {
                for (let dx = 0; dx < dotSize; dx += step) {
                    const px = Math.round(dotX + dx);
                    const py = Math.round(dotY + dy);
                    next.push({
                        tx: px,
                        ty: py,
                        x: px + (Math.random() - 0.5) * 160,
                        y: py + (Math.random() - 0.5) * 160,
                        vx: 0,
                        vy: 0,
                        size: width < 640 ? 2.4 : 3.1,
                        accent: true,
                    });
                }
            }

            particles = next;
        };

        buildParticles();
        const observer = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
            },
            { threshold: 0.15 },
        );
        observer.observe(wrap);

        const onMove = (e: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.active = true;
        };
        const onLeave = () => {
            mouse.active = false;
        };

        canvas.addEventListener('pointermove', onMove, { passive: true });
        canvas.addEventListener('pointerleave', onLeave);
        window.addEventListener('resize', buildParticles);

        const render = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const width = canvas.width / dpr;
            const height = canvas.height / dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            settleAmount += ((inView ? 1 : 0.15) - settleAmount) * 0.05;

            for (let i = 0; i < particles.length; i += 1) {
                const pt = particles[i];
                const homeStrength = 0.04 + settleAmount * 0.14;
                pt.vx += (pt.tx - pt.x) * homeStrength;
                pt.vy += (pt.ty - pt.y) * homeStrength;

                if (mouse.active) {
                    const dx = pt.x - mouse.x;
                    const dy = pt.y - mouse.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 4900 && distSq > 1) {
                        const force = (1 - Math.sqrt(distSq) / 70) * 8;
                        pt.vx += (dx / Math.sqrt(distSq)) * force;
                        pt.vy += (dy / Math.sqrt(distSq)) * force;
                    }
                }

                pt.vx *= 0.78;
                pt.vy *= 0.78;
                pt.x += pt.vx;
                pt.y += pt.vy;

                ctx.fillStyle = pt.accent ? '#b4a1fb' : '#edecf1';
                ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
            }

            raf = window.requestAnimationFrame(render);
        };
        raf = window.requestAnimationFrame(render);

        return () => {
            window.cancelAnimationFrame(raf);
            observer.disconnect();
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerleave', onLeave);
            window.removeEventListener('resize', buildParticles);
        };
    }, [reduced]);

    return (
        <footer className="signature-footer">
            <div ref={wrapRef} className="signature-stage">
                <span className="kicker-box signature-badge mono-xs">CG</span>
                {reduced ? (
                    <p className="signature-fallback">
                        CHETHANA G<span className="work-dot" aria-hidden="true" />
                    </p>
                ) : (
                    <canvas ref={canvasRef} className="signature-canvas" aria-label="Chethana G." />
                )}
            </div>

            <div className="signature-sub">
                <p className="signature-role">BUILDER &amp; DEVELOPER · ASPIRING TECH ENGINEER</p>
                <p className="mono-xs">CLEAN CODE · SHARP CRAFT</p>
            </div>

            <div className="site-footer">
                <p>© 2026 Chethana G.</p>
                <span>{clock}</span>
                <a href="#identity" data-selbox data-sel-padx="6" data-sel-pady="4">
                    Back to top ↑
                </a>
            </div>
        </footer>
    );
}
