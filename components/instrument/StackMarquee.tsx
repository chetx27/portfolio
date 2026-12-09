const STACK_ITEMS = [
    'NEXT.JS',
    'REACT',
    'TYPESCRIPT',
    'PYTHON',
    'OPENCV',
    'MEDIAPIPE',
    'TAILWIND',
    'NODE.JS',
    'FIGMA',
    'PREMIERE PRO',
    'AFTER EFFECTS',
    'GIT',
];

export function StackMarquee() {
    return (
        <section className="stack-band" aria-label="Daily stack">
            <div className="stack-band-head">
                <div className="kicker">
                    <span className="kicker-box">STACK</span>
                    <span>Daily drivers</span>
                </div>
            </div>
            <div className="stack-marquee" role="marquee" aria-label="Tools and technologies">
                <div className="stack-track">
                    {[0, 1].map((dup) => (
                        <div key={dup} className="stack-group" aria-hidden={dup === 1}>
                            {STACK_ITEMS.map((item) => (
                                <span key={`${dup}-${item}`} className="stack-item">
                                    <span className="stack-glyph" aria-hidden="true">
                                        ◩
                                    </span>
                                    <span>{item}</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
