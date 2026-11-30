'use client';

import { PixelIcon } from '@/components/ui/PixelIcon';
import { useSiteScroll } from '@/components/layout/SmoothScroll';

export function Footer() {
    const { scrollTo } = useSiteScroll();

    return (
        <footer className="surface-ink relative overflow-hidden border-t border-line" data-surface="ink">
            <div className="shell flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="meta text-text-2">Chethana G / Bengaluru / 2026</p>
                    <p className="mt-3 text-text-1">Thanks for stopping by.</p>
                </div>
                <div
                    className="relative w-56 border border-dotted border-acid px-4 py-5 text-text-1"
                    style={{
                        clipPath:
                            'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
                    }}
                >
                    <p className="meta">Admit one</p>
                    <p className="pixel mt-3 text-2xl text-acid">2026</p>
                    <p className="meta mt-3 text-text-2">General admission</p>
                </div>
                <button type="button" className="meta inline-flex min-h-11 items-center gap-2 text-acid" onClick={() => scrollTo(0)}>
                    <PixelIcon name="down-arrow" className="rotate-180" />
                    Top
                </button>
            </div>
            <div className="shell overflow-hidden" aria-hidden="true">
                <p className="pixel translate-y-0 text-[clamp(3.2rem,18vw,8rem)] leading-none text-text-1 md:translate-y-1/2 md:text-mega">
                    CHETHANA
                </p>
            </div>
        </footer>
    );
}
