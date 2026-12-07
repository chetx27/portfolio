'use client';

import { site } from '@/content/site';
import { useEffect } from 'react';

const LINKS = [
    { label: 'Work', href: '/#work', index: '02' },
    { label: 'Experience', href: '/#experience', index: '03' },
    { label: 'Manifesto', href: '/#manifesto', index: '04' },
    { label: 'Practice', href: '/#practice', index: '05' },
    { label: 'About', href: '/#about', index: '06' },
    { label: 'Editing', href: '/#editing', index: '07' },
    { label: 'Writing', href: '/#writing', index: '08' },
    { label: 'Contact', href: '/#contact', index: '09' },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
    useEffect(() => {
        document.documentElement.dataset.menu = open ? 'open' : 'closed';
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.documentElement.dataset.menu = 'closed';
        };
    }, [open, onClose]);

    return (
        <div id="site-menu" className={`menu${open ? ' is-open' : ''}`} hidden={!open}>
            <nav aria-label="Primary">
                {LINKS.map((item) => (
                    <a key={item.href} className="big" href={item.href} onClick={onClose}>
                        <span>{item.label}</span>
                        <span className="mono">{item.index}</span>
                    </a>
                ))}
            </nav>
            <div className="menu-meta">
                <span>{site.status}</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                {site.socials.map((item) => (
                    <a key={item.label} href={item.url} target="_blank" rel="noreferrer noopener">
                        {item.label}
                    </a>
                ))}
            </div>
        </div>
    );
}
