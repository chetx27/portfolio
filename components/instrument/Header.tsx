'use client';

import { LocalTime } from '@/components/instrument/LocalTime';
import { MobileMenu } from '@/components/instrument/MobileMenu';
import { site } from '@/content/site';
import { useEffect, useState } from 'react';

export function Header() {
    const [edged, setEdged] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);
    const [focused, setFocused] = useState(false);

    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setEdged(y > 8);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? y / max : 0);
            if (!open && !focused) setHidden(y > last && y > 80);
            else setHidden(false);
            last = y;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [open, focused]);

    useEffect(() => {
        const nodes = site.nav
            .map((item) => document.getElementById(item.href.split('#')[1] ?? ''))
            .filter((node): node is HTMLElement => Boolean(node));
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible?.target.id) setActive(visible.target.id);
            },
            { rootMargin: '-45% 0px -50% 0px', threshold: [0.1, 0.25, 0.5] },
        );
        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <header
                className={`site-header${edged ? ' is-edged' : ''}${hidden ? ' is-hidden' : ''}`}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            >
                <div className="header-grid">
                    <a className="wordmark" href="#top">
                        Chethana <span className="dot">G.</span>
                    </a>
                    <LocalTime className="mono header-time" />
                    <nav className="header-nav" aria-label="Primary">
                        {site.nav.map((item) => {
                            const id = item.href.split('#')[1];
                            return (
                                <a key={item.href} className="nav-link" href={item.href} aria-current={active === id ? 'location' : undefined}>
                                    <span className="nav-mark" aria-hidden="true" />
                                    <span className="nav-roll">
                                        <span>{item.label}</span>
                                        <span>{item.label}</span>
                                    </span>
                                    <sup className="nav-num">{item.index}</sup>
                                </a>
                            );
                        })}
                    </nav>
                    <button
                        type="button"
                        className="text-btn menu-toggle"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? 'Close' : 'Menu'}
                    </button>
                </div>
                <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
            </header>
            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}
