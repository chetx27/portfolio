'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`shell ${className}`}>{children}</div>;
}

export function Grid({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`grid-12 ${className}`}>{children}</div>;
}

export function Hairline({ inverse = false }: { inverse?: boolean }) {
    const ref = useRef<HTMLSpanElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        if (!node || reduced) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    node.classList.add('is-drawn');
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [reduced]);

    return <span ref={ref} className="hairline" data-draw={inverse ? undefined : ''} aria-hidden="true" />;
}

export function Button({ href, children }: { href: string; children: ReactNode }) {
    const external = href.startsWith('http') || href.startsWith('mailto:');
    return (
        <a className="btn" href={href} {...(external && href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
            <span>{children}</span>
        </a>
    );
}

export function TextButton({ href, children, cursor }: { href: string; children: ReactNode; cursor?: string }) {
    const external = href.startsWith('http');
    return (
        <a
            className="text-btn"
            href={href}
            data-cursor={cursor}
            {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        >
            <span>{children}</span>
            <span className="arrow" aria-hidden="true">
                {external ? '↗' : '↓'}
            </span>
        </a>
    );
}

export function TextLink({ href, children, cursor }: { href: string; children: ReactNode; cursor?: string }) {
    const external = href.startsWith('http');
    return (
        <a className={`text-link${external ? ' ext' : ''}`} href={href} data-cursor={cursor} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
            {children}
        </a>
    );
}

export function SectionHeader({ index, label, title, count }: { index: string; label: string; title: string; count?: string }) {
    return (
        <header>
            <Hairline />
            <div className="section-kicker">
                <p className="mono-xs">
                    {index} — {label}
                </p>
                {count ? <p className="mono-xs">{count}</p> : null}
            </div>
            <h2 className="d1" style={{ marginTop: 'var(--space-5)' }}>
                {title}
            </h2>
        </header>
    );
}
