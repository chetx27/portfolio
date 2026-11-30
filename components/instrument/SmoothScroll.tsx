'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useEffect, type ReactNode } from 'react';

export function SmoothScroll({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();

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
            const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false });
            lenis.on('scroll', () => ScrollTrigger.update());
            const tick = (time: number) => lenis.raf(time * 1000);
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);
            const watch = new MutationObserver(() => {
                if (document.documentElement.dataset.menu === 'open') lenis.stop();
                else lenis.start();
            });
            watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-menu'] });
            cleanup = () => {
                watch.disconnect();
                gsap.ticker.remove(tick);
                lenis.destroy();
            };
        })();
        return () => {
            dead = true;
            cleanup();
        };
    }, [reduced]);

    return children;
}
