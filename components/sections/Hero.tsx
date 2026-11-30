'use client';

import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { NotchCard } from '@/components/ui/NotchCard';
import { PixelClock } from '@/components/ui/PixelClock';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { duoSrc } from '@/lib/data/projects';
import { MAILTO } from '@/lib/data/socials';
import { useSiteScroll } from '@/components/layout/SmoothScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function useCount(target: number, run: boolean, reduced: boolean): number {
    const [value, setValue] = useState(reduced ? target : 0);

    useEffect(() => {
        if (!run) return;
        if (reduced) {
            setValue(target);
            return;
        }
        let step = 0;
        const total = 18;
        const timer = window.setInterval(() => {
            step += 1;
            setValue(Math.round((target * step) / total));
            if (step >= total) window.clearInterval(timer);
        }, 45);
        return () => window.clearInterval(timer);
    }, [reduced, run, target]);

    return value;
}

export function Hero({ repos }: { repos: number }) {
    const root = useRef<HTMLElement>(null);
    const red = useRef<HTMLSpanElement>(null);
    const reduced = useReducedMotion();
    const { scrollTo } = useSiteScroll();
    const [seen, setSeen] = useState(false);
    const years = useCount(3, seen, reduced);
    const projects = useCount(5, seen, reduced);
    const repoCount = useCount(repos, seen, reduced);
    const [duo, setDuo] = useState(true);

    useEffect(() => {
        const node = root.current;
        if (!node) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) setSeen(true);
        });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const layer = red.current;
        if (!layer || reduced) return;
        let dead = false;
        let revert = () => {};
        void (async () => {
            const gsap = (await import('gsap')).default;
            const { ScrollTrigger } = await import('gsap/ScrollTrigger');
            if (dead) return;
            gsap.registerPlugin(ScrollTrigger);
            const ctx = gsap.context(() => {
                gsap.fromTo(layer, { filter: 'blur(48px)', opacity: 0 }, { filter: 'blur(28px)', opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.3 });
                gsap.to(layer, {
                    filter: 'blur(6px)',
                    opacity: 0.4,
                    ease: 'none',
                    scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
                });
            });
            revert = () => ctx.revert();
        })();
        return () => {
            dead = true;
            revert();
        };
    }, [reduced]);

    return (
        <section id="hero" ref={root} data-surface="ink" className="surface-ink relative flex min-h-[100svh] flex-col overflow-hidden">
            <div className="shell relative flex flex-1 flex-col justify-center py-10">
                <div
                    className="relative"
                    onMouseMove={(event) => {
                        if (reduced || !red.current) return;
                        const rect = event.currentTarget.getBoundingClientRect();
                        const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 24;
                        const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 24;
                        red.current.style.translate = `${Math.max(-12, Math.min(12, dx))}px ${Math.max(-12, Math.min(12, dy))}px`;
                    }}
                >
                    <span
                        ref={red}
                        aria-hidden="true"
                        className="pixel pointer-events-none absolute left-0 top-0 text-mega text-signal"
                        style={{ filter: reduced ? 'blur(28px)' : 'blur(48px)', transform: 'scale(1.04)', opacity: reduced ? 0.7 : 0 }}
                    >
                        CHETHANA
                    </span>
                    <h1 className="pixel relative text-mega text-text-1">CHETHANA</h1>
                </div>
                <p className="display mt-6 text-h1 text-text-1">
                    Built weird.
                    <span className="block text-acid">Ships clean.</span>
                </p>
                <p className="mt-6 max-w-[52ch] text-text-2">
                    I engineer intelligent systems — computer vision, signal pipelines, geospatial models — and ship them through interfaces that actually feel good to use.
                </p>
                <p className="meta mt-6 flex flex-wrap gap-x-2 gap-y-1 text-text-2">
                    <span>Bengaluru /</span>
                    <span>Open to opportunities /</span>
                    <span>
                        IST <PixelClock />
                    </span>
                </p>
                <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_280px]">
                    <div className="flex flex-wrap gap-3">
                        <Magnetic>
                            <Button href={MAILTO}>Let&apos;s talk</Button>
                        </Magnetic>
                        <Button href="#selected-projects" variant="outline">
                            See work
                        </Button>
                    </div>
                    <NotchCard
                        corner="bl"
                        aspect="4 / 5"
                        notchW={150}
                        notchH={78}
                        className="w-full justify-self-stretch sm:max-w-[280px] sm:justify-self-start lg:justify-self-end"
                        notch={<span className="display text-sm leading-none text-text-1">Full stack / AI / Web3</span>}
                    >
                        <Image src="/chethana.jpg" alt="" fill sizes="280px" className="object-cover" aria-hidden />
                        <Image
                            src={duo ? duoSrc('/chethana.jpg') : '/chethana.jpg'}
                            alt="Chethana G"
                            fill
                            priority
                            sizes="280px"
                            className="object-cover opacity-100 transition-opacity duration-2 ease-out [@media(hover:hover)]:hover:opacity-0"
                            onError={() => setDuo(false)}
                        />
                    </NotchCard>
                </div>
                <dl className="mt-10 flex flex-wrap gap-8">
                    <div>
                        <dt className="meta text-text-3">Years</dt>
                        <dd className="display mt-2 text-h3 text-acid">{years}+</dd>
                    </div>
                    <div>
                        <dt className="meta text-text-3">Projects</dt>
                        <dd className="display mt-2 text-h3 text-acid">{projects}+</dd>
                    </div>
                    <div>
                        <dt className="meta text-text-3">Repos</dt>
                        <dd className="display mt-2 text-h3 text-acid">{repoCount}</dd>
                    </div>
                </dl>
            </div>
            <button type="button" className="meta mx-auto mb-6 inline-flex min-h-11 items-center gap-3 text-text-2" onClick={() => scrollTo('#about-me')}>
                <PixelIcon name="down-arrow" className={reduced ? undefined : 'pixel-bob'} />
                Scroll
                <PixelIcon name="down-arrow" className={reduced ? undefined : 'pixel-bob'} />
            </button>
        </section>
    );
}
