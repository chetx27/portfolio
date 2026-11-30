'use client';

import { Magnetic } from '@/components/ui/Magnetic';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { useSiteScroll } from '@/components/layout/SmoothScroll';
import { MAILTO } from '@/lib/data/socials';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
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
    const pathname = usePathname();
    const { scrollTo } = useSiteScroll();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [hot, setHot] = useState<string | null>(null);

    const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        if (pathname !== '/') return;
        if (href === '/') {
            event.preventDefault();
            scrollTo(0);
            window.history.replaceState(null, '', '/');
            return;
        }
        const hash = href.split('#')[1];
        if (!hash) return;
        const target = document.getElementById(hash);
        if (!target) return;
        event.preventDefault();
        scrollTo(`#${hash}`);
        window.history.replaceState(null, '', `#${hash}`);
    };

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
                    'sticky top-0 z-50 border-b border-line bg-ink-0 transition-transform duration-300 ease-out',
                    hidden && !open ? '-translate-y-full' : 'translate-y-0',
                )}
                data-surface="ink"
            >
                <div className="shell relative flex h-14 items-center justify-between gap-4 sm:gap-6">
                    <Link href="/" className="pixel relative z-[1] shrink-0 text-lg tracking-wide text-text-1">
                        CG
                    </Link>
                    <nav
                        className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-x-5 xl:gap-x-7 lg:flex"
                        aria-label="Primary"
                    >
                        {LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="meta min-h-11 whitespace-nowrap px-1 text-text-2 transition-colors duration-150 hover:text-text-1"
                                onClick={(event) => go(event, link.href)}
                                onMouseEnter={() => setHot(link.label)}
                                onMouseLeave={() => setHot(null)}
                                onFocus={() => setHot(link.label)}
                                onBlur={() => setHot(null)}
                            >
                                <ScrambleText text={link.label} active={hot === link.label} />
                            </Link>
                        ))}
                    </nav>
                    <div className="relative z-[1] flex shrink-0 items-center gap-3 sm:gap-4">
                        <Magnetic>
                            <a href={MAILTO} className="meta inline-flex min-h-11 items-center gap-2 border border-text-1 px-3 text-text-1 sm:px-4">
                                Let&apos;s talk
                                <PixelIcon name="arrow-up-right" />
                            </a>
                        </Magnetic>
                        <button
                            type="button"
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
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
