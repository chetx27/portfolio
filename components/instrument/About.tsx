import { site } from '@/content/site';
import { experience } from '@/content/experience';
import { formatRange } from '@/content/format';
import Image from 'next/image';

export function About() {
    return (
        <section id="about" className="chapter">
            <div className="kicker">
                <span>06</span>
                <span>About</span>
            </div>
            <h2 className="display">About</h2>
            <div className="about-grid">
                <figure>
                    <div className="fig-portrait">
                        <Image src={site.portrait} alt={site.portraitAlt} fill sizes="(min-width: 900px) 36vw, 100vw" />
                    </div>
                    <figcaption className="figcap">{site.portraitCaption}</figcaption>
                </figure>
                <div>
                    <p className="lede" style={{ marginTop: 0 }}>
                        {site.description}
                    </p>
                    <h3 className="mono" style={{ marginTop: 36 }}>
                        Experience
                    </h3>
                    {experience.map((entry) =>
                        entry.roles.map((role) => (
                            <div key={`${entry.org}-${role.title}`} className="exp-row">
                                <span>{formatRange(role.start, role.end)}</span>
                                <p>
                                    <strong>{entry.org}</strong>
                                    <br />
                                    <span className="quiet">
                                        {role.title}
                                        {entry.location || entry.mode ? ` · ${[entry.location, entry.mode].filter(Boolean).join(', ')}` : ''}
                                    </span>
                                </p>
                            </div>
                        )),
                    )}
                    <h3 className="mono" style={{ marginTop: 36 }}>
                        Tools
                    </h3>
                    <p className="tools" style={{ color: 'var(--mute)', fontFamily: '"JetBrains Mono", ui-monospace, monospace', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: 12 }}>
                        {site.stack.flatMap((row) => row.items).join('  /  ')}
                    </p>
                </div>
            </div>
        </section>
    );
}
