'use client';

import { TraceCanvas } from '@/components/instrument/TraceCanvas';
import { Button, TextButton } from '@/components/instrument/primitives';
import { MAILTO, site } from '@/content/site';
import { useLayoutEffect, useRef } from 'react';

function FitName() {
    const box = useRef<HTMLDivElement>(null);
    const word = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const fit = () => {
            const parent = box.current;
            const el = word.current;
            const suffix = parent?.querySelector<HTMLElement>('.g');
            if (!parent || !el || !suffix) return;
            el.style.fontSize = '100px';
            const width = el.getBoundingClientRect().width || 1;
            const next = (available: number) => {
                const size = (available / width) * 100;
                el.style.fontSize = `${size}px`;
                suffix.style.fontSize = `${size * 0.28}px`;
            };
            next(parent.clientWidth);
            const suffixWidth = suffix.getBoundingClientRect().width;
            next(Math.max(80, parent.clientWidth - suffixWidth - 12));
        };
        fit();
        document.fonts?.ready.then(fit).catch(() => {});
        const observer = new ResizeObserver(fit);
        if (box.current) observer.observe(box.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={box} className="hero-name">
            <span ref={word}>{site.given}</span>
            <span className="g">{site.initial}</span>
        </div>
    );
}

export function Hero() {
    const statement = site.statement.split(site.statementEmphasis);

    return (
        <section id="top" className="hero shell">
            <h1 className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
                Chethana G, AI and full-stack engineer
            </h1>
            <div className="hero-row mono-xs">
                <p>{site.eyebrow}</p>
                <p className="mid">{site.disciplines}</p>
                <p style={{ textAlign: 'right' }}>{site.coords}</p>
            </div>
            <FitName />
            <TraceCanvas />
            <div className="hero-bottom">
                <div className="hero-copy">
                    <p className="d2 measure-s">
                        {statement[0]}
                        <em>{site.statementEmphasis}</em>
                        {statement[1]}
                    </p>
                    <div className="hero-actions">
                        <Button href={MAILTO}>Write to me</Button>
                        <TextButton href="#work">See selected work</TextButton>
                    </div>
                </div>
                <div className="hero-now">
                    <p className="mono-xs">Currently</p>
                    {site.currently.map((item) => (
                        <div key={item.org} className="now-row">
                            <span>{item.org}</span>
                            <span className="mono-xs">{item.role}</span>
                        </div>
                    ))}
                    <p className="status">
                        <span className="status-dot" aria-hidden="true" />
                        <span className="mono-xs">{site.status}</span>
                    </p>
                </div>
            </div>
            <div className="scroll-cue">
                <span className="mono-xs">Scroll</span>
                <span className="scroll-stem" aria-hidden="true" />
            </div>
        </section>
    );
}
