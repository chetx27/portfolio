'use client';

import { PixelIcon } from '@/components/ui/PixelIcon';
import { Stack } from '@/components/sections/Stack';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const ROWS = [
    {
        lead: 'Technically',
        strong: 'Ambitious',
        copy: 'Computer vision, signal pipelines, geospatial models. The weird problems.',
    },
    {
        lead: 'Effortless',
        strong: 'Interfaces',
        copy: 'Then I make the system feel good to actually use.',
    },
    {
        lead: 'Built in',
        strong: 'Public',
        copy: 'Documenting the process, sharing the learning, shipping it where people can see.',
    },
];

export function About() {
    const line = useRef<HTMLHeadingElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const node = line.current;
        if (!node || reduced) return;
        const words = [...node.querySelectorAll('span')];
        let dead = false;
        let revert = () => {};
        void (async () => {
            const gsap = (await import('gsap')).default;
            const { ScrollTrigger } = await import('gsap/ScrollTrigger');
            if (dead) return;
            gsap.registerPlugin(ScrollTrigger);
            const ctx = gsap.context(() => {
                gsap.fromTo(
                    words,
                    { opacity: 0.15 },
                    {
                        opacity: 1,
                        stagger: 0.04,
                        ease: 'none',
                        scrollTrigger: { trigger: node, start: 'top 80%', end: 'bottom 55%', scrub: true },
                    },
                );
            });
            revert = () => ctx.revert();
        })();
        return () => {
            dead = true;
            revert();
        };
    }, [reduced]);

    return (
        <section id="about-me" data-surface="paper" className="surface-paper section" aria-labelledby="about-title">
            <span id="about" className="sr-only">
                About
            </span>
            <div className="shell relative">
                <div className="max-w-3xl">
                    <p className="serif text-h3">This is me.</p>
                    <h2 id="about-title" ref={line} className="display mt-4 text-h2">
                        {'I build technically ambitious systems — then make them feel effortless to use.'.split(' ').map((word, index) => (
                            <span key={`${word}-${index}`} className="mr-[0.28em] inline-block">
                                {word}
                            </span>
                        ))}
                    </h2>
                    <div className="mt-10 space-y-6">
                        {ROWS.map((row) => (
                            <div key={row.strong} className="grid grid-cols-[1fr_auto] items-center gap-4 border-t border-dotted border-acid-dim pt-4">
                                <div>
                                    <p>
                                        <span className="font-light">{row.lead} </span>
                                        <span className="font-semibold">{row.strong}</span>
                                    </p>
                                    <p className="mt-1 text-on-paper-2">{row.copy}</p>
                                </div>
                                <PixelIcon name="smiley" className="h-8 w-8 text-acid-dim" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Stack />
        </section>
    );
}
