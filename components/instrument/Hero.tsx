'use client';

import { WorkOrbit } from '@/components/instrument/WorkOrbit';
import { MAILTO, site } from '@/content/site';
import { useEffect, useRef } from 'react';

function clamp(value: number) {
    return Math.min(1, Math.max(0, value));
}

function settle(progress: number) {
    const shifted = clamp((progress - 0.08) / 0.84);
    return shifted * shifted * (3 - 2 * shifted);
}

export function Hero() {
    const pin = useRef<HTMLElement>(null);
    const figure = useRef<HTMLDivElement>(null);
    const intro = useRef<HTMLDivElement>(null);
    const next = useRef<HTMLHeadingElement>(null);
    const floor = useRef<HTMLDivElement>(null);
    const dock = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const apply = (progress: number) => {
            const eased = reduce ? 0 : settle(progress);
            const wide = window.innerWidth >= 800;
            const figureNode = figure.current;
            if (figureNode) {
                const x = eased * (wide ? 14 : 2);
                const y = eased * (wide ? 12 : 6);
                const scale = 1 - eased * (wide ? 0.36 : 0.2);
                figureNode.style.transform = `translate(calc(-50% + ${x}vw), ${y}vh) scale(${scale})`;
                const whiteIn = clamp((eased - 0.12) / 0.7);
                const photo = figureNode.querySelector<HTMLElement>('.orbit-photo');
                const white = figureNode.querySelector<HTMLElement>('.orbit-white');
                if (photo) photo.style.opacity = String(1 - whiteIn);
                if (white) white.style.opacity = String(whiteIn);
            }
            const leave = clamp(eased / 0.46);
            if (intro.current) {
                intro.current.style.opacity = String(1 - clamp((eased - 0.22) / 0.16));
                intro.current.style.transform = `translateY(${-leave * 12}vh)`;
            }
            const arrive = clamp((eased - 0.5) / 0.38);
            if (next.current) {
                next.current.style.opacity = String(arrive);
                next.current.style.transform = `translateY(calc(-50% + ${(1 - arrive) * 5}vh))`;
            }
            if (floor.current) floor.current.style.opacity = String(eased);
            const dockLeave = 1 - clamp(eased / 0.42);
            if (dock.current) {
                dock.current.style.opacity = String(dockLeave);
                dock.current.style.transform = `translateY(${(1 - dockLeave) * 28}px)`;
            }
        };

        const onScroll = () => {
            const node = pin.current;
            if (!node) return;
            const total = node.offsetHeight - window.innerHeight;
            const passed = Math.min(Math.max(-node.getBoundingClientRect().top, 0), Math.max(total, 0));
            apply(total > 0 ? passed / total : 0);
        };

        onScroll();
        if (reduce) return;
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return (
        <section id="identity" ref={pin} className="hero-pin">
            <div className="hero-sticky">
                <div className="orbit-grid" aria-hidden="true" />
                <div className="orbit-floor" ref={floor} aria-hidden="true" />
                <div className="hero-intro" ref={intro}>
                    <p className="im">I&apos;m</p>
                    <h1 className="stage-name">Chethana</h1>
                </div>
                <h2 className="orbit-title hero-next" ref={next}>
                    AI/ WEB3 /
                    <br />
                    Full stack dev
                </h2>
                <WorkOrbit ref={figure} />
                <div className="hero-dock" ref={dock}>
                    <p>{site.description}</p>
                    <div className="stage-actions">
                        <a className="btn-fill" href="#work">
                            See the work
                        </a>
                        <a className="btn-line" href={MAILTO}>
                            Write to me
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
