'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Preloader() {
    const pathname = usePathname();
    const reduced = useReducedMotion();
    const [count, setCount] = useState(0);
    const [gone, setGone] = useState(pathname.startsWith('/projects'));
    const [wipe, setWipe] = useState(false);

    useEffect(() => {
        if (reduced || pathname.startsWith('/projects')) {
            setGone(true);
            return;
        }
        if (sessionStorage.getItem('chethana-preloader') === '1') {
            setGone(true);
            return;
        }
        setGone(false);
        let value = 0;
        const timer = window.setInterval(() => {
            value = Math.min(100, value + 4);
            setCount(value);
            if (value >= 100) {
                window.clearInterval(timer);
                setWipe(true);
                window.setTimeout(() => {
                    sessionStorage.setItem('chethana-preloader', '1');
                    setGone(true);
                }, 280);
            }
        }, 36);
        return () => window.clearInterval(timer);
    }, [pathname, reduced]);

    if (gone) return null;

    return (
        <button
            type="button"
            aria-label="Skip intro"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-0"
            onClick={() => {
                sessionStorage.setItem('chethana-preloader', '1');
                setGone(true);
            }}
        >
            <span className="pixel text-h2 text-acid">{String(count).padStart(3, '0')}</span>
            <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 origin-bottom bg-acid"
                style={{ height: '100%', transform: wipe ? 'scaleY(1)' : 'scaleY(0)', transition: 'transform var(--dur-2) var(--ease-out)' }}
            />
        </button>
    );
}
