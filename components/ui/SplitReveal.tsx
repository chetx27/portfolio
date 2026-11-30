'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function SplitReveal({
    text,
    className,
    as: Tag = 'h2',
    mode = 'words',
}: {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'p';
    mode?: 'words' | 'chars';
}) {
    const ref = useRef<HTMLHeadingElement>(null);
    const reduced = useReducedMotion();
    const units = mode === 'chars' ? text.split('') : text.split(' ');

    useEffect(() => {
        const node = ref.current;
        if (!node || reduced) return;
        const bits = [...node.querySelectorAll<HTMLElement>('[data-bit]')];
        bits.forEach((bit) => {
            bit.style.transform = 'translateY(110%)';
        });
        let ctx: { revert: () => void } | undefined;
        let dead = false;
        void (async () => {
            const gsap = (await import('gsap')).default;
            const { ScrollTrigger } = await import('gsap/ScrollTrigger');
            if (dead) return;
            gsap.registerPlugin(ScrollTrigger);
            ctx = gsap.context(() => {
                gsap.to(bits, {
                    y: 0,
                    duration: 0.8,
                    stagger: mode === 'chars' ? 0.03 : 0.05,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: node, start: 'top 85%' },
                });
            }, node);
        })();
        return () => {
            dead = true;
            ctx?.revert();
        };
    }, [mode, reduced, text]);

    return (
        <Tag ref={ref} className={cn(className)}>
            {units.map((unit, index) => (
                <span key={`${unit}-${index}`} className="inline-block overflow-hidden align-bottom">
                    <span data-bit className="inline-block" style={reduced ? undefined : { transform: 'translateY(110%)' }}>
                        {unit}
                        {mode === 'words' && index < units.length - 1 ? '\u00A0' : ''}
                    </span>
                </span>
            ))}
        </Tag>
    );
}
