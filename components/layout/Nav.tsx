'use client';

import { Magnetic } from '@/components/ui/Magnetic';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { MAILTO } from '@/lib/data/socials';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MobileMenu } from '@/components/layout/MobileMenu';

const LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about-me' },
    { label: 'Projects', href: '/#selected-projects' },
    { label: 'Experience', href: '/#my-experience' },
    { label: 'Music', href: '/#music' },
    { label: 'Writing', href: '/#blog' },
    { label: 'Contact', href: '/#contact' },
];

export function Nav() {
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [hot, setHot] = useState<string | null>(null);

    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const next = window.scrollY;
            setHidden(next > last && next > 80);
            last = next;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    'sticky top-0 z-50 border-b border-line bg-ink-0 transition-transform duration-2 ease-out',
                    hidden && !open ? '-translate-y-full' : 'translate-y-0',
                )}
                data-surface="ink"
            >
                <div className="shell flex h-16 items-center gap-4">
                    <nav className="hidden min-w-0 flex-1 items-center justify-between lg:flex" aria-label="Primary">
                        {LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="meta min-h-11 text-text-2 hover:text-text-1"
                                onMouseEnter={() => setHot(link.label)}
                                onMouseLeave={() => setHot(null)}
                                onFocus={() => setHot(link.label)}
                                onBlur={() => setHot(null)}
                            >
                                <ScrambleText text={link.label} active={hot === link.label} />
                            </Link>
                        ))}
                    </nav>
                    <Link href="/" className="pixel text-lg text-text-1 lg:hidden">
                        CG
                    </Link>
                    <div className="ml-auto flex items-center gap-2">
                        <Magnetic>
                            <a href={MAILTO} className="meta inline-flex min-h-11 items-center gap-2 rounded-pill bg-acid px-3 text-ink-0 sm:px-4">
                                Let&apos;s talk
                                <PixelIcon name="arrow-up-right" />
                            </a>
                        </Magnetic>
                        <button
                            type="button"
                            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
                            aria-label="Open menu"
                            aria-expanded={open}
                            onClick={() => setOpen(true)}
                        >
                            <span className="flex flex-col gap-1.5">
                                <span className="block h-px w-5 bg-text-1" />
                                <span className="block h-px w-5 bg-text-1" />
                            </span>
                        </button>
                    </div>
                </div>
            </header>
            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}
