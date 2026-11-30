'use client';

import { useSiteScroll } from '@/components/layout/SmoothScroll';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { Scribble } from '@/components/ui/Scribble';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type MouseEvent } from 'react';

const LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about-me' },
    { label: 'Projects', href: '/#selected-projects' },
    { label: 'Experience', href: '/#my-experience' },
    { label: 'Music', href: '/#music' },
    { label: 'Writing', href: '/#blog' },
    { label: 'Contact', href: '/#contact' },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
    const ref = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const { scrollTo } = useSiteScroll();

    const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        onClose();
        if (pathname !== '/') return;
        if (href === '/') {
            event.preventDefault();
            scrollTo(0);
            return;
        }
        const hash = href.split('#')[1];
        const target = hash ? document.getElementById(hash) : null;
        if (!target) return;
        event.preventDefault();
        window.setTimeout(() => scrollTo(`#${hash}`), 40);
    };

    useEffect(() => {
        if (!open) return;
        const node = ref.current;
        if (!node) return;
        const previous = document.activeElement as HTMLElement | null;
        const getItems = () => [...node.querySelectorAll<HTMLElement>('a, button')];
        getItems()[0]?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (event.key !== 'Tab') return;
            const items = getItems();
            const first = items[0];
            const last = items[items.length - 1];
            if (!first || !last) return;
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
            previous?.focus();
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div ref={ref} className="surface-paper fixed inset-0 z-[60] overflow-y-auto px-6 py-6 text-on-paper-1" data-surface="paper">
            <div className="mb-10 flex justify-end">
                <button type="button" className="inline-flex h-11 w-11 items-center justify-center" aria-label="Close menu" onClick={onClose}>
                    <PixelIcon name="close" className="h-6 w-6" />
                </button>
            </div>
            <ul className="space-y-2">
                {LINKS.map((link) => (
                    <li key={link.href} className="group relative">
                        <Scribble kind="x" className="pointer-events-none absolute -left-2 top-1 hidden h-10 w-10 group-hover:block group-focus-within:block" />
                        <Link href={link.href} onClick={(event) => go(event, link.href)} className="display block py-2 pl-12 text-h2">
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function navLinks() {
    return LINKS;
}

export function NavLink({
    href,
    label,
    className,
    onClick,
}: {
    href: string;
    label: string;
    className?: string;
    onClick?: () => void;
}) {
    return (
        <Link href={href} onClick={onClick} className={cn('meta inline-flex min-h-11 items-center', className)}>
            {label}
        </Link>
    );
}
