import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type ButtonProps = {
    href: string;
    children: ReactNode;
    variant?: 'acid' | 'outline' | 'white' | 'ink';
    className?: string;
    external?: boolean;
};

const styles = {
    acid: 'bg-acid text-ink-0',
    outline: 'border border-text-1/50 bg-transparent text-text-1',
    white: 'bg-text-1 text-ink-0',
    ink: 'bg-ink-0 text-acid',
};

export function Button({ href, children, variant = 'acid', className, external = false }: ButtonProps) {
    return (
        <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            className={cn(
                'meta inline-flex min-h-11 items-center justify-center px-5 py-3 transition-colors duration-150 ease-out',
                styles[variant],
                className,
            )}
        >
            {children}
        </a>
    );
}
