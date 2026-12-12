'use client';

import { MobileMenu } from '@/components/instrument/MobileMenu';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
    const [open, setOpen] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let raf = 0;
        const sync = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? window.scrollY / max : 0);
        };
        const onScroll = () => {
            if (raf) return;
            raf = window.requestAnimationFrame(() => {
                raf = 0;
                sync();
            });
        };
        sync();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', sync, { passive: true });
        return () => {
            if (raf) window.cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', sync);
        };
    }, []);

    return (
        <>
            <header className="hud hud-top">
                <Link className="mark-brand" href="/#identity" aria-label="Chethana - Portfolio home">
                    <span className="mark">CG.</span>
                    <span className="mark-sep" aria-hidden="true">
                        /
                    </span>
                    <span className="mark-sub">Chethana — Portfolio</span>
                </Link>
                <button type="button" className="text-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
                    {open ? 'Close' : 'Menu'}
                </button>
            </header>
            <div className="hud hud-bottom hud-progress-only" aria-hidden="true">
                <span className="hud-progress">
                    <span style={{ transform: `scaleX(${progress})` }} />
                </span>
            </div>
            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}
