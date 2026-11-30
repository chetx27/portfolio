'use client';

import { useEffect, useState } from 'react';

export function PixelClock() {
    const [time, setTime] = useState('--:--');

    useEffect(() => {
        const tick = () => {
            setTime(
                new Intl.DateTimeFormat('en-GB', {
                    timeZone: 'Asia/Kolkata',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }).format(new Date()),
            );
        };
        tick();
        const timer = window.setInterval(tick, 60_000);
        return () => window.clearInterval(timer);
    }, []);

    return <span className="pixel">{time}</span>;
}
