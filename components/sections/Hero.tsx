'use client';

import { Button } from '@/components/ui/Button';
import { PixelClock } from '@/components/ui/PixelClock';
import { MAILTO } from '@/lib/data/socials';
import { useSiteScroll } from '@/components/layout/SmoothScroll';
import Image from 'next/image';

export function Hero({ repos }: { repos: number }) {
    const { scrollTo } = useSiteScroll();

    return (
        <section id="hero" data-surface="ink" className="surface-ink relative min-h-[100svh] overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
                    backgroundSize: '72px 72px',
                    opacity: 0.45,
                }}
            />
            <div className="absolute inset-y-0 right-0 hidden w-[62%] bg-[#E8E6F0] lg:block" aria-hidden="true">
                <Image src="/chethana.jpg" alt="" fill priority sizes="48vw" className="object-cover object-top opacity-90 grayscale contrast-125" style={{ mixBlendMode: 'multiply' }} />
            </div>
            <div className="shell relative flex min-h-[100svh] flex-col justify-between py-8 lg:py-10">
                <div className="relative h-56 w-full overflow-hidden bg-[#E8E6F0] lg:hidden">
                    <Image src="/chethana.jpg" alt="Chethana G" fill priority sizes="100vw" className="object-cover object-top grayscale contrast-125" style={{ mixBlendMode: 'multiply' }} />
                </div>
                <p className="meta mt-6 max-w-[18ch] text-text-2 lg:mt-0">
                    / Computer vision
                    <br />
                    / Signal pipelines
                    <br />
                    / Full stack
                </p>
                <h1 className="display relative z-[1] text-[clamp(3.15rem,14vw,12rem)] leading-[0.78] tracking-[-0.045em] text-white mix-blend-difference">
                    CHETHANA
                </h1>
                <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,28rem)_auto] lg:gap-10">
                    <div>
                        <p className="max-w-[36ch] text-lg text-text-1">
                            I engineer intelligent systems and ship them through interfaces that feel good to use.
                        </p>
                        <p className="meta mt-4 text-text-2">
                            Bengaluru / Open / IST <PixelClock /> / {repos} repos
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button type="button" className="meta inline-flex min-h-11 items-center justify-center bg-text-1 px-5 py-3 text-ink-0" onClick={() => scrollTo('#selected-projects')}>
                            See the work
                        </button>
                        <Button href={MAILTO} variant="outline" className="lg:border-ink-0/50 lg:text-ink-0">
                            Let&apos;s talk
                        </Button>
                    </div>
                </div>
                <button type="button" className="meta mt-6 inline-flex min-h-11 items-center text-text-3" onClick={() => scrollTo('#selected-projects')}>
                    Scroll
                </button>
            </div>
        </section>
    );
}
