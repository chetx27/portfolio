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
                <button type="button" className="meta inline-flex min-h-11 items-center gap-2 text-acid" onClick={() => scrollTo(0)}>
                    <PixelIcon name="down-arrow" className="rotate-180" />
                    Top
                </button>
            </div>
            <div className="shell overflow-hidden" aria-hidden="true">
                <p className="display translate-y-0 text-[clamp(3.2rem,16vw,9rem)] leading-none text-text-1 md:translate-y-1/2">
                    CHETHANA
                </p>
            </div>
        </footer>
    );
}
