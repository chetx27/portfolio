'use client';

import { MobileMenu } from '@/components/instrument/MobileMenu';
import { useEffect, useState } from 'react';

function timecode(frames: number) {
    const ff = String(frames % 24).padStart(2, '0');
    const total = Math.floor(frames / 24);
    const ss = String(total % 60).padStart(2, '0');
    const mm = String(Math.floor(total / 60) % 60).padStart(2, '0');
    const hh = String(Math.floor(total / 3600)).padStart(2, '0');
    return `${hh}:${mm}:${ss}:${ff}`;
}

export function Header() {
    const [open, setOpen] = useState(false);
    const [clock, setClock] = useState('00:00:00:00');
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frames = 0;
        let last = 0;
        let raf = 0;
        const loop = (now: number) => {
            if (now - last > 1000 / 24) {
                frames += 1;
                last = now;
                setClock(timecode(frames));
                const max = document.documentElement.scrollHeight - window.innerHeight;
                setProgress(max > 0 ? window.scrollY / max : 0);
            }
            raf = window.requestAnimationFrame(loop);
        };
        raf = window.requestAnimationFrame(loop);
        return () => window.cancelAnimationFrame(raf);
    }, []);

    return (
        <>
            <header className="hud hud-top">
                <a className="mark" href="#identity">
                    CG.
                </a>
                <button type="button" className="text-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
                    {open ? 'Close' : 'Menu'}
                </button>
            </header>
            <div className="hud hud-bottom" aria-hidden="true">
                <span>{clock}</span>
                <span className="hud-progress">
                    <span style={{ transform: `scaleX(${progress})` }} />
                </span>
            </div>
            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}
