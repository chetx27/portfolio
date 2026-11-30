'use client';

import { publishScrollVelocity } from '@/hooks/useScrollVelocity';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';

type ScrollApi = {
    scrollTo: (_target: string | number) => void;
};

const ScrollContext = createContext<ScrollApi>({
    scrollTo: (target) => {
        if (typeof target === 'number') window.scrollTo({ top: target });
        else document.querySelector(target)?.scrollIntoView();
    },
});

export function useSiteScroll(): ScrollApi {
    return useContext(ScrollContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();
    const api = useRef<ScrollApi>({
        scrollTo: (target) => {
            if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'auto' });
            else document.querySelector(target)?.scrollIntoView();
        },
    });

    useEffect(() => {
        if (reduced) return;
        let dead = false;
        let cleanup = () => {};
        void (async () => {
            const Lenis = (await import('lenis')).default;
            const gsap = (await import('gsap')).default;
            const { ScrollTrigger } = await import('gsap/ScrollTrigger');
            if (dead) return;
            gsap.registerPlugin(ScrollTrigger);
            const lenis = new Lenis({ lerp: 0.1 });
            lenis.on('scroll', (event: { velocity: number }) => {
                publishScrollVelocity(event.velocity);
                ScrollTrigger.update();
            });
            const tick = (time: number) => {
                lenis.raf(time * 1000);
            };
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);
            api.current.scrollTo = (target) => {
                if (typeof target === 'number') lenis.scrollTo(target, { duration: 1.15 });
                else lenis.scrollTo(target, { offset: -72, duration: 1.15 });
            };
            cleanup = () => {
                gsap.ticker.remove(tick);
                lenis.destroy();
            };
        })();
        return () => {
            dead = true;
            cleanup();
        };
    }, [reduced]);

    return <ScrollContext.Provider value={api.current}>{children}</ScrollContext.Provider>;
}
