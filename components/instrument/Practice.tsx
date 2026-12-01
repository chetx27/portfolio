import { site } from '@/content/site';

const COPY: Record<string, string> = {
    'AI / ML': 'Computer vision, signal pipelines, and the models behind them.',
    'Systems / Backend': 'The services that hold a product up once it leaves the notebook.',
    Frontend: 'Interfaces for the systems, built to feel good to use.',
    Tools: 'The daily kit around the work.',
};

export function Practice() {
    return (
        <section id="practice" className="chapter">
            <div className="kicker">
                <span>04</span>
                <span>Practice</span>
            </div>
            <h2 className="display">What I do</h2>
            <p className="lede">{site.statement}</p>
            <div style={{ marginTop: 36 }}>
                {site.stack.map((row, index) => (
                    <article key={row.group} className="service">
                        <p className="mono">0{index + 1}</p>
                        <div>
                            <h3>{row.group}</h3>
                            <p>{COPY[row.group]}</p>
                        </div>
                        <p className="tools">{row.items.join('  /  ')}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
