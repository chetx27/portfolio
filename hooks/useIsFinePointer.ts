'use client';

import { useEffect, useState } from 'react';

export function useIsFinePointer(): boolean {
    const [fine, setFine] = useState(false);

    useEffect(() => {
        const query = window.matchMedia('(hover: hover) and (pointer: fine)');
        const update = () => setFine(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    return fine;
}
