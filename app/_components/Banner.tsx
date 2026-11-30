'use client';
import Button from '@/components/Button';
import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ChevronDown } from 'lucide-react';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <div
                className="container relative flex min-h-[calc(100svh-4rem)] flex-col justify-between py-10 md:py-14"
                ref={containerRef}
            >
                {/* Top meta row */}
                <div className="slide-up-and-fade flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                    <span>Bengaluru · Open to opportunities</span>
                    <span className="hidden sm:inline">Builder · AIML · Full stack · Web3</span>
                </div>

                {/* Hero — brand-first like Bulse */}
                <div className="my-auto max-w-5xl pt-8 pb-10">
                    <p className="slide-up-and-fade font-serif text-xl sm:text-2xl md:text-3xl text-muted-foreground italic leading-snug max-w-[28ch]">
                        This isn&apos;t your typical developer portfolio.
                    </p>

                    <h1 className="slide-up-and-fade mt-6 font-anton text-[clamp(3.5rem,16vw,9.5rem)] leading-[0.88] tracking-tight">
                        <span className="text-primary">Chethana</span>
                    </h1>

                    <div className="slide-up-and-fade mt-8 max-w-xl space-y-5">
                        <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                            Don&apos;t{' '}
                            <span className="font-semibold text-primary">
                                play safe
                            </span>
                            . I engineer intelligent systems — computer vision,
                            signal pipelines, geospatial models — and ship them
                            through interfaces that actually feel good to use.
                        </p>

                        <div className="dot-divider-x max-w-[200px]" />

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Button
                                as="link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href={`mailto:${GENERAL_INFO.email}`}
                                variant="primary"
                                className="banner-button !rounded-md"
                            >
                                Let&apos;s Talk
                            </Button>
                            <a
                                href="#selected-projects"
                                className="text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
                            >
                                See work ↓
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom: stats + scroll */}
                <div className="slide-up-and-fade flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-wrap gap-8 sm:gap-12">
                        <div>
                            <p className="font-anton text-3xl sm:text-4xl text-primary leading-none">
                                3+
                            </p>
                            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                Years building
                            </p>
                        </div>
                        <div>
                            <p className="font-anton text-3xl sm:text-4xl text-primary leading-none">
                                5+
                            </p>
                            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                Selected projects
                            </p>
                        </div>
                        <div>
                            <p className="font-anton text-3xl sm:text-4xl text-primary leading-none">
                                48
                            </p>
                            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                                Public repos
                            </p>
                        </div>
                    </div>

                    <a
                        href="#about-me"
                        className="group inline-flex flex-col items-center gap-1 self-center sm:self-end text-[10px] uppercase tracking-[0.28em] text-muted-foreground hover:text-primary transition-colors"
                    >
                        Scroll
                        <ChevronDown
                            size={18}
                            className="animate-bounce text-primary group-hover:translate-y-0.5"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Banner;
