'use client';

import { LocalTime } from '@/components/instrument/LocalTime';
import { site } from '@/content/site';
import { useEffect, useRef } from 'react';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        document.documentElement.dataset.menu = open ? 'open' : 'closed';
        if (!open) return;
        const node = ref.current;
        const main = document.getElementById('main');
        main?.setAttribute('inert', '');
        const previous = document.activeElement as HTMLElement | null;
        const items = () => [...(node?.querySelectorAll<HTMLElement>('a, button') ?? [])];
        items()[0]?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (event.key !== 'Tab') return;
            const list = items();
            const first = list[0];
            const last = list[list.length - 1];
            if (!first || !last) return;
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            main?.removeAttribute('inert');
            previous?.focus();
            document.documentElement.dataset.menu = 'closed';
        };
    }, [open, onClose]);

    return (
        <div id="mobile-menu" ref={ref} className={`menu-sheet${open ? ' is-open' : ''}`} hidden={!open}>
            <nav aria-label="Mobile">
                {site.nav.map((item) => (
                    <a key={item.href} className="menu-link" href={item.href} onClick={onClose}>
                        <span className="mono-xs">{item.index}</span>
                        <span className="mask">
                            <span>{item.label}</span>
                        </span>
                    </a>
                ))}
            </nav>
            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-6)' }}>
                <p className="status">
                    <span className="status-dot" aria-hidden="true" />
                    <span className="mono-xs">{site.status}</span>
                </p>
                <a className="text-link" href={`mailto:${site.email}`} style={{ display: 'inline-block', marginTop: 'var(--space-3)' }}>
                    {site.email}
                </a>
                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', margin: 'var(--space-5) 0 0', padding: 0, listStyle: 'none' }}>
                    {site.socials.map((item) => (
                        <li key={item.label}>
                            <a className="mono-xs text-link ext" href={item.url} target="_blank" rel="noreferrer noopener">
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <p style={{ marginTop: 'var(--space-5)' }}>
                    <LocalTime className="mono-xs" />
                </p>
            </div>
        </div>
    );
}
