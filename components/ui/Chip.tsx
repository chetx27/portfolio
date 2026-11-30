import { cn } from '@/lib/utils';

export function Chip({ children, className }: { children: string; className?: string }) {
    return (
        <span
            className={cn(
                'meta inline-flex min-h-8 items-center border border-paper-line px-2 py-1 text-on-paper-1 transition-colors duration-1 ease-out hover:border-acid hover:bg-acid hover:text-ink-0',
                className,
            )}
        >
            {children}
        </span>
    );
}
