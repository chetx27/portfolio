'use client';

import { ScrambleText } from '@/components/ui/ScrambleText';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const ITEMS = [
    { id: 'hero', label: '01' },
    { id: 'marquee', label: '02' },
    { id: 'about-me', label: '03' },
    { id: 'selected-projects', label: '04' },
    { id: 'my-experience', label: '05' },
    { id: 'music', label: '06' },
    { id: 'blog', label: '07' },
    { id: 'contact', label: '08' },
];

export function SectionIndex() {
    const pathname = usePathname();
    const [active, setActive] = useState('hero');
    const [hot, setHot] = useState<string | null>(null);

    useEffect(() => {
        if (pathname !== '/') return;
        const nodes = ITEMS.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => Boolean(node));
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible?.target.id) setActive(visible.target.id);
            },
            { rootMargin: '-40% 0px -45% 0px', threshold: [0.15, 0.4] },
        );
        nodes.forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, [pathname]);

    if (pathname !== '/') return null;

    return (
        <nav aria-label="Section index" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 border-l border-dotted border-line-strong pl-3 xl:block">
            <ol className="space-y-3">
                {ITEMS.map((item) => (
                    <li key={item.id}>
                        <a
                            href={`#${item.id}`}
                            className={cn('meta block', active === item.id ? 'text-acid' : 'text-text-3')}
                            onMouseEnter={() => setHot(item.label)}
                            onMouseLeave={() => setHot(null)}
                        >
                            <ScrambleText text={item.label} active={hot === item.label || active === item.id} />
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}
