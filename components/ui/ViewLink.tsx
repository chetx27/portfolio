'use client';

import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type ViewLinkProps = {
    href: string;
    className?: string;
    children: ReactNode;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    onFocus?: () => void;
    onBlur?: () => void;
};

export function ViewLink({
    href,
    className,
    children,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
}: ViewLinkProps) {
    const router = useRouter();
    const reduced = useReducedMotion();

    const go = (event: MouseEvent<HTMLAnchorElement>) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (href.startsWith('http')) return;
        event.preventDefault();
        const start = document.startViewTransition?.bind(document);
        if (!reduced && start) start(() => router.push(href));
        else router.push(href);
    };

    return (
        <a
            href={href}
            className={cn(className)}
            onClick={go}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onFocus={onFocus}
            onBlur={onBlur}
        >
            {children}
        </a>
    );
}
