'use client';

import { useEffect, useRef, useState } from 'react';

const GHOST_STACK = ['AI', 'WEB3', 'FULL STACK', 'VISION', 'PYTHON', 'NEXT.JS', 'MOTION'];
const HUD_UPDATES = [
    'AI PIPELINES  //  COMPUTER VISION',
    'WEB3 PROTOCOLS  //  ON-CHAIN UX',
    'FULL STACK  //  PRODUCTION SYSTEMS',
    'VISUAL CRAFT  //  STORYTELLING',
];

function clamp(v: number) {
    return Math.min(1, Math.max(0, v));
}

function bandOpacity(p: number, start: number, fadeIn: number, fadeOut: number, end: number) {
    if (p < start || p > end) return 0;
    if (p < fadeIn) return clamp((p - start) / Math.max(fadeIn - start, 0.001));
    if (p > fadeOut) return clamp((end - p) / Math.max(end - fadeOut, 0.001));
    return 1;
}

export function Manifesto() {
    const pinRef = useRef<HTMLElement>(null);
    const [progress, setProgress] = useState(0);
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const syncMq = () => setReduced(mq.matches);
        syncMq();
        mq.addEventListener('change', syncMq);

        const onScroll = () => {
            const node = pinRef.current;
            if (!node) return;
            const total = node.offsetHeight - window.innerHeight;
            if (total <= 0) {
                setProgress(1);
                return;
            }
            const passed = Math.min(Math.max(-node.getBoundingClientRect().top, 0), total);
            setProgress(passed / total);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            mq.removeEventListener('change', syncMq);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const p = reduced ? 0.85 : progress;

    const beat1 = bandOpacity(p, -0.02, 0.03, 0.21, 0.25);
    const beat2 = bandOpacity(p, 0.21, 0.25, 0.41, 0.45);
    const beat3 = bandOpacity(p, 0.41, 0.45, 0.58, 0.62);
    const beat4 = bandOpacity(p, 0.58, 0.62, 0.73, 0.77);
    const beat5 = clamp((p - 0.73) / 0.06);

    const hudIdx = Math.min(HUD_UPDATES.length - 1, Math.floor(clamp(p / 0.24) * HUD_UPDATES.length));
    const strikeRatio = clamp((p - 0.45) / 0.07);
    const typeRatio = clamp((p - 0.62) / 0.08);
    const wipeRatio = clamp((p - 0.73) / 0.1);
    const squiggleRatio = clamp((p - 0.86) / 0.1);

    if (reduced) {
        return (
            <section id="manifesto" className="chapter manifesto-static" aria-label="Manifesto">
                <p className="kicker">
                    <span className="kicker-box">04</span>
                    <span>Manifesto</span>
                </p>
                <div className="manifesto-static-body">
                    <p className="mono-xs manifesto-counter">01 — 05 // PHILOSOPHY</p>
                    <h2 className="manifesto-big">
                        IDEAS MOVE FAST.
                        <br />
                        CRAFT STAYS SHARP<span className="work-dot" aria-hidden="true" />
                    </h2>
                    <p className="manifesto-sub">
                        Anyone can write code. Few make it feel effortless — I build it to <em>last.</em>
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section id="manifesto" ref={pinRef} className="manifesto-pin" aria-label="Philosophy interlude">
            <div className="manifesto-sticky">
                <div className="orbit-grid" aria-hidden="true" />
                <div className="orbit-floor" style={{ opacity: 0.7 }} aria-hidden="true" />

                {/* Beat 1: Ideas move fast */}
                <div className="m-beat" style={{ opacity: beat1, pointerEvents: beat1 > 0.2 ? 'auto' : 'none' }}>
                    <div
                        className="m-ghost-stack"
                        aria-hidden="true"
                        style={{ transform: `translateY(${-clamp(p / 0.25) * 32}%)` }}
                    >
                        {GHOST_STACK.map((tool) => (
                            <span key={tool}>{tool}</span>
                        ))}
                    </div>
                    <p className="m-counter mono-xs">01 / 05</p>
                    <h2 className="m-display">
                        IDEAS MOVE FAST.
                        <br />
                        SYSTEMS SCALE FASTER.
                    </h2>
                    <div className="m-hud-pill mono-xs">{HUD_UPDATES[hudIdx]}</div>
                </div>

                {/* Beat 2: Craft stays sharp */}
                <div className="m-beat" style={{ opacity: beat2, pointerEvents: beat2 > 0.2 ? 'auto' : 'none' }}>
                    <p className="m-counter mono-xs">02 / 05</p>
                    <div className="m-cad-wrap">
                        <span className="m-cad-tag m-cad-tl mono-xs">Craft</span>
                        <span className="m-cad-tag m-cad-tr mono-xs">Precision</span>
                        <h2 className="m-display">
                            CRAFT
                            <br />
                            STAYS SHARP<span className="work-dot" aria-hidden="true" />
                        </h2>
                        <span className="m-cad-tag m-cad-br mono-xs">Focus</span>
                    </div>
                </div>

                {/* Beat 3: Morphing label */}
                <div className="m-beat" style={{ opacity: beat3, pointerEvents: beat3 > 0.2 ? 'auto' : 'none' }}>
                    <p className="m-counter mono-xs">03 / 05</p>
                    <div className="m-morph">
                        <div className="m-morph-old" aria-hidden="true">
                            <span>DEVELOPER</span>
                            <span className="m-strike" style={{ transform: `scaleX(${strikeRatio})` }} />
                        </div>
                        <div className="m-morph-new" style={{ opacity: clamp((p - 0.46) / 0.06) }}>
                            <p className="m-morph-kicker">AI / WEB3</p>
                            <div className="m-morph-box">FULL STACK</div>
                            <h2 className="m-display">ENGINEER</h2>
                        </div>
                    </div>
                </div>

                {/* Beat 4: Terminal prompt */}
                <div className="m-beat" style={{ opacity: beat4, pointerEvents: beat4 > 0.2 ? 'auto' : 'none' }}>
                    <p className="m-counter mono-xs">04 / 05</p>
                    <h2 className="m-display m-terminal">
                        <span className="m-caret">&gt;</span>{' '}
                        <span>{'> ANYONE CAN SHIP CODE.'.slice(2, 2 + Math.round(typeRatio * 20))}</span>
                        <br />
                        <span style={{ opacity: clamp((p - 0.65) / 0.05) }}>
                            FEW MAKE IT <span className="m-bracket">FEEL REAL.</span>
                        </span>
                    </h2>
                </div>

                {/* Beat 5: Circular white/paper curtain wipe */}
                <div
                    className="m-wipe"
                    style={{
                        opacity: beat5 > 0 ? 1 : 0,
                        clipPath: `circle(${wipeRatio * 150}% at 76% 54%)`,
                    }}
                >
                    <div
                        className="m-wipe-ghosts"
                        aria-hidden="true"
                        style={{ transform: `translateY(${(1 - clamp((p - 0.78) / 0.15)) * 18}%)` }}
                    >
                        <span>SYSTEMS MAKE IT FAST.</span>
                        <span>SYSTEMS MAKE IT FAST.</span>
                        <span className="is-solid">SYSTEMS MAKE IT FAST.</span>
                        <span>SYSTEMS MAKE IT FAST.</span>
                        <span>SYSTEMS MAKE IT FAST.</span>
                    </div>

                    <div className="m-wipe-final" style={{ opacity: clamp((p - 0.82) / 0.06) }}>
                        <p className="m-counter mono-xs" style={{ color: 'rgba(11, 9, 17, 0.55)' }}>
                            05 / 05
                        </p>
                        <p className="m-make-it">I BUILD IT TO</p>
                        <h2 className="m-good">
                            LAST<span className="m-good-dot" aria-hidden="true" />
                        </h2>
                        <svg className="m-squiggle" viewBox="0 0 420 34" fill="none" aria-hidden="true">
                            <path
                                d="M4 22 C 65 8, 120 28, 195 16 C 275 4, 338 24, 416 14"
                                stroke="#b4a1fb"
                                strokeWidth="7"
                                strokeLinecap="round"
                                style={{
                                    strokeDasharray: 440,
                                    strokeDashoffset: 440 * (1 - squiggleRatio),
                                }}
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
