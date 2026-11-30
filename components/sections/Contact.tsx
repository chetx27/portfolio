'use client';

import { CopyEmail } from '@/components/ui/CopyEmail';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { Scribble } from '@/components/ui/Scribble';
import { SOCIALS } from '@/lib/data/socials';
import { useEffect, useRef } from 'react';

export function Contact() {
    const box = useRef<HTMLDivElement>(null);
    const title = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const fit = () => {
            const wrap = box.current;
            const node = title.current;
            if (!wrap || !node) return;
            let size = Math.min(window.innerWidth * 0.18, 180);
            node.style.fontSize = `${size}px`;
            while (node.scrollWidth > wrap.clientWidth && size > 32) {
                size -= 2;
                node.style.fontSize = `${size}px`;
            }
        };
        fit();
        const observer = new ResizeObserver(fit);
        if (box.current) observer.observe(box.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="contact" data-surface="paper" className="surface-paper section" aria-labelledby="contact-title">
            <div ref={box} className="shell relative">
                <div className="relative">
                    <h2 id="contact-title" ref={title} className="display whitespace-nowrap leading-none">
                        Let&apos;s talk
                    </h2>
                    <Scribble kind="underline" className="mt-2 h-10 w-64" />
                </div>
                <div className="mt-10">
                    <CopyEmail />
                </div>
                <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {SOCIALS.map((item) => (
                        <li key={item.label}>
                            <a href={item.href} target="_blank" rel="noreferrer noopener" className="meta inline-flex min-h-11 items-center gap-2">
                                {item.label}
                                <span className="text-on-paper-2">{item.handle}</span>
                                <PixelIcon name="arrow-up-right" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
