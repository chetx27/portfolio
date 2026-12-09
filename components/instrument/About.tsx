'use client';

import { MAILTO, site } from '@/content/site';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const REEL_ITEMS = ['WEB APPS', 'AI PIPELINES', 'VISUAL STORIES'] as const;

const DISCIPLINES = [
    'FULL-STACK WEB DEV',
    'AI & COMPUTER VISION',
    'INTERACTIVE MOTION UI',
    'VIDEO EDITING & REELS',
    'MEDIA & CONTENT LEAD',
    'DIGITAL MARKETING',
];

const TOOL_CHIPS = [
    'NEXT.JS',
    'REACT',
    'TYPESCRIPT',
    'PYTHON',
    'OPENCV',
    'MEDIAPIPE',
    'TAILWIND',
    'NODE.JS',
    'FIGMA',
    'PREMIERE',
    'AFTER EFFECTS',
    'GIT',
];

export function About() {
    const portraitRef = useRef<HTMLDivElement>(null);
    const [activeReel, setActiveReel] = useState(1);
    const [dims, setDims] = useState({ w: 530, h: 673 });

    useEffect(() => {
        const measure = () => {
            const rect = portraitRef.current?.getBoundingClientRect();
            if (rect && rect.width > 0) {
                setDims({ w: Math.round(rect.width), h: Math.round(rect.height) });
            }
        };
        measure();
        window.addEventListener('resize', measure, { passive: true });
        return () => window.removeEventListener('resize', measure);
    }, []);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (mq.matches) return;
        const timer = window.setInterval(() => {
            setActiveReel((v) => (v + 1) % REEL_ITEMS.length);
        }, 2200);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <section id="about" className="chapter about-chapter" aria-label="About">
            <div className="kicker">
                <span className="kicker-box">06</span>
                <span>About</span>
            </div>

            <div className="about-grid">
                <div className="about-copy-col">
                    <h2 className="about-headline">
                        Hi, I&apos;m Chethana. A builder, developer, and aspiring tech engineer based in Bengaluru.
                    </h2>

                    <div className="about-reel" aria-label="Core craft">
                        <span className="about-reel-prefix mono-xs">I MAKE</span>
                        <div className="about-reel-lines">
                            {REEL_ITEMS.map((item, idx) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setActiveReel(idx)}
                                    className={`about-reel-item${activeReel === idx ? ' is-active' : ''}`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <p className="about-narrative">
                        I work as a <span className="bio-pill">builder &amp; developer</span> and{' '}
                        <span className="bio-pill">aspiring tech engineer</span>, focused on{' '}
                        <span className="bio-pill">AI &amp; Machine Learning</span> at Cambridge Institute of Technology (CIT).
                        Beyond writing code, I shape <span className="bio-pill">visual stories</span> as Media Content Lead at GDG
                        CIT, on the TEDxCITBengaluru Media Team, and as Inter-Collegiate Fest Digital Marketing Lead — building
                        systems and edits that <span className="bio-pill">feel effortless</span>.
                    </p>

                    <div className="about-columns">
                        <div>
                            <h3 className="mono-xs">Disciplines</h3>
                            <ul className="about-disc-list">
                                {DISCIPLINES.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="mono-xs">Tools</h3>
                            <div className="about-tools-wrap">
                                {TOOL_CHIPS.map((tool) => (
                                    <span key={tool} className="meta-badge">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="about-actions">
                        <a
                            className="view-case"
                            href={site.resumeUrl ?? MAILTO}
                            download={site.resumeUrl ? true : undefined}
                            data-selbox
                            data-sel-padx="8"
                            data-sel-pady="6"
                        >
                            <span>{site.resumeUrl ? 'Download resume ↓' : 'Request my resume ↗'}</span>
                        </a>
                    </div>
                </div>

                <figure className="about-portrait-col">
                    <div ref={portraitRef} className="about-portrait-card" data-selbox data-sel-padx="0" data-sel-pady="0">
                        <div className="about-portrait-bar mono-xs">
                            <span>Chethana G. / Portrait</span>
                            <span>Bengaluru, IN</span>
                        </div>
                        <div className="fig-portrait">
                            <Image src={site.portrait} alt={site.portraitAlt} fill sizes="(min-width: 900px) 38vw, 100vw" />
                        </div>
                        <div className="selbox" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                            <span>
                                {dims.w} × {dims.h}
                            </span>
                        </div>
                    </div>
                    <figcaption className="figcap" style={{ marginTop: 14 }}>
                        {site.portraitCaption}
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
