'use client';

import { useEffect, useState } from 'react';

let velocity = 0;
const listeners = new Set<(value: number) => void>();

export function publishScrollVelocity(value: number): void {
    velocity = value;
    listeners.forEach((listener) => listener(value));
    if (typeof document !== 'undefined') {
        document.documentElement.style.setProperty('--scroll-v', String(Math.min(Math.abs(value), 3)));
        document.documentElement.dataset.scrollDir = value >= 0 ? 'down' : 'up';
    }
}

export function useScrollVelocity(): number {
    const [value, setValue] = useState(velocity);

    useEffect(() => {
        const listener = (next: number) => setValue(next);
        listeners.add(listener);
        return () => {
            listeners.delete(listener);
        };
    }, []);

    return value;
}
