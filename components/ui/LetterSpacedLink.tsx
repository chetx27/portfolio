'use client';

import { PixelIcon } from '@/components/ui/PixelIcon';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { ViewLink } from '@/components/ui/ViewLink';

export function LetterSpacedLink({ href, className }: { href: string; className?: string }) {
    const [hot, setHot] = useState(false);

    return (
        <ViewLink
            href={href}
            className={cn('inline-flex min-h-11 items-center gap-3 text-signal', className)}
            onMouseEnter={() => setHot(true)}
            onMouseLeave={() => setHot(false)}
            onFocus={() => setHot(true)}
            onBlur={() => setHot(false)}
        >
            <span className="sr-only">Read more</span>
            <span
                aria-hidden="true"
                className="meta text-signal"
                style={{ letterSpacing: hot ? '0.9em' : '0.6em', transition: 'letter-spacing var(--dur-2) var(--ease-out)' }}
            >
                READ MORE
            </span>
            <PixelIcon
                name="arrow-up-right"
                className={cn('text-signal transition-transform duration-2 ease-out', hot ? 'translate-x-1' : 'translate-x-0')}
            />
        </ViewLink>
    );
}
