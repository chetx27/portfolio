'use client';

import { cn } from '@/lib/utils';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

type Corner = 'tl' | 'tr' | 'bl' | 'br';

type NotchCardProps = {
    corner?: Corner;
    notchW?: number;
    notchH?: number;
    radius?: number;
    aspect?: string;
    className?: string;
    strokeClassName?: string;
    children: ReactNode;
    notch?: ReactNode;
};

function pathFor(w: number, h: number, r: number, nw: number, nh: number, corner: Corner): string {
    const radius = Math.max(0, Math.min(r, 28));
    const inner = Math.min(12, radius);
    const notchWidth = Math.min(nw, w * 0.72);
    const notchHeight = Math.min(nh, h * 0.4);

    if (corner === 'bl') {
        return [
            `M ${radius} 0`,
            `H ${w - radius}`,
            `A ${radius} ${radius} 0 0 1 ${w} ${radius}`,
            `V ${h - radius}`,
            `A ${radius} ${radius} 0 0 1 ${w - radius} ${h}`,
            `H ${notchWidth + inner}`,
            `A ${inner} ${inner} 0 0 1 ${notchWidth} ${h - inner}`,
            `V ${h - notchHeight + inner}`,
            `A ${inner} ${inner} 0 0 0 ${notchWidth - inner} ${h - notchHeight}`,
            `H 0`,
            `V ${radius}`,
            `A ${radius} ${radius} 0 0 1 ${radius} 0`,
            'Z',
        ].join(' ');
    }

    if (corner === 'br') {
        return [
            `M ${radius} 0`,
            `H ${w - radius}`,
            `A ${radius} ${radius} 0 0 1 ${w} ${radius}`,
            `V ${h - notchHeight}`,
            `H ${w - notchWidth + inner}`,
            `A ${inner} ${inner} 0 0 0 ${w - notchWidth} ${h - notchHeight + inner}`,
            `V ${h - inner}`,
            `A ${inner} ${inner} 0 0 1 ${w - notchWidth - inner} ${h}`,
            `H ${radius}`,
            `A ${radius} ${radius} 0 0 1 0 ${h - radius}`,
            `V ${radius}`,
            `A ${radius} ${radius} 0 0 1 ${radius} 0`,
            'Z',
        ].join(' ');
    }

    if (corner === 'tl') {
        return [
            `M 0 ${notchHeight}`,
            `H ${notchWidth - inner}`,
            `A ${inner} ${inner} 0 0 0 ${notchWidth} ${notchHeight - inner}`,
            `V ${inner}`,
            `A ${inner} ${inner} 0 0 1 ${notchWidth + inner} 0`,
            `H ${w - radius}`,
            `A ${radius} ${radius} 0 0 1 ${w} ${radius}`,
            `V ${h - radius}`,
            `A ${radius} ${radius} 0 0 1 ${w - radius} ${h}`,
            `H ${radius}`,
            `A ${radius} ${radius} 0 0 1 0 ${h - radius}`,
            `V ${notchHeight}`,
            'Z',
        ].join(' ');
    }

    return [
        `M ${radius} 0`,
        `H ${w - notchWidth - inner}`,
        `A ${inner} ${inner} 0 0 1 ${w - notchWidth} ${inner}`,
        `V ${notchHeight - inner}`,
        `A ${inner} ${inner} 0 0 0 ${w - notchWidth + inner} ${notchHeight}`,
        `H ${w}`,
        `V ${h - radius}`,
        `A ${radius} ${radius} 0 0 1 ${w - radius} ${h}`,
        `H ${radius}`,
        `A ${radius} ${radius} 0 0 1 0 ${h - radius}`,
        `V ${radius}`,
        `A ${radius} ${radius} 0 0 1 ${radius} 0`,
        'Z',
    ].join(' ');
}

const notchStyle = (corner: Corner, notchW: number, notchH: number): React.CSSProperties => {
    if (corner === 'bl') return { left: 0, bottom: 0, width: notchW, height: notchH };
    if (corner === 'br') return { right: 0, bottom: 0, width: notchW, height: notchH };
    if (corner === 'tl') return { left: 0, top: 0, width: notchW, height: notchH };
    return { right: 0, top: 0, width: notchW, height: notchH };
};

export function NotchCard({
    corner = 'bl',
    notchW = 168,
    notchH = 72,
    radius = 20,
    aspect = '4 / 5',
    className,
    strokeClassName,
    children,
    notch,
}: NotchCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState({ w: 480, h: 600 });
    const id = useId().replace(/:/g, '');

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const measure = () => {
            const rect = node.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) setBox({ w: rect.width, h: rect.height });
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const d = pathFor(box.w, box.h, radius, notchW, notchH, corner);

    return (
        <div ref={ref} className={cn('relative', className)} style={{ aspectRatio: aspect }}>
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `path('${d}')` }}>
                {children}
            </div>
            <svg className={cn('pointer-events-none absolute inset-0 h-full w-full text-line-strong', strokeClassName)} aria-hidden="true">
                <path id={id} d={d} fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            {notch ? (
                <div className="absolute flex items-end p-3" style={notchStyle(corner, notchW, notchH)}>
                    {notch}
                </div>
            ) : null}
        </div>
    );
}
