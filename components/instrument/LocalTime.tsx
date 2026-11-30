'use client';

import { useEffect, useState } from 'react';

export function LocalTime({ className = 'mono' }: { className?: string }) {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const tick = () => {
            setTime(
                new Intl.DateTimeFormat('en-GB', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                }).format(new Date()),
            );
        };
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, []);

    return <span className={className}>{time ? `Bengaluru  ${time} IST` : 'Bengaluru  00:00:00 IST'}</span>;
}
