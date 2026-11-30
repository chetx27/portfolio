'use client';

import { useEffect, useState } from 'react';

export function GridOverlay() {
    const [on, setOn] = useState(false);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            const tag = (event.target as HTMLElement | null)?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            if (event.key === 'g' || event.key === 'G') setOn((value) => !value);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div className={`grid-overlay${on ? ' is-on' : ''}`} aria-hidden="true">
            <div className="shell">
                <div className="cols">
                    {Array.from({ length: 12 }, (_, index) => (
                        <span key={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
