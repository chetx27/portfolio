import { Hairline, SectionHeader, TextLink } from '@/components/instrument/primitives';
import { site } from '@/content/site';
import Image from 'next/image';

export function About() {
    return (
        <section id="about" className="section">
            <div className="shell">
                <SectionHeader index="02" label="About" title="About" />
                <div className="grid-12" style={{ marginTop: 'var(--space-8)', alignItems: 'start' }}>
                    <div className="portrait-wrap about-photo">
                        <div className="portrait">
                            <Image src={site.portrait} alt={site.portraitAlt} fill sizes="(min-width: 1024px) 28vw, 100vw" />
                        </div>
                        <p className="mono-xs" style={{ marginTop: 'var(--space-3)' }}>
                            {site.portraitCaption}
                        </p>
                    </div>
                    <div className="about-copy">
                        <p className="d2">{site.aboutLead}</p>
                        <p className="lede" style={{ marginTop: 'var(--space-6)' }}>
                            {site.description}
                        </p>
                        <div style={{ marginTop: 'var(--space-7)' }}>
                            <Hairline />
                            {site.facts.map((fact) => (
                                <div key={fact.label}>
                                    <div className="fact-row">
                                        <p className="mono-xs">{fact.label}</p>
                                        <p style={{ gridColumn: '3 / -1' }}>{fact.value}</p>
                                    </div>
                                    <Hairline />
                                </div>
                            ))}
                            <div className="fact-row">
                                <p className="mono-xs">Elsewhere</p>
                                <p style={{ gridColumn: '3 / -1', display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                    <TextLink href={site.socials[0].url}>GitHub</TextLink>
                                    <TextLink href={site.socials[1].url}>LinkedIn</TextLink>
                                    <TextLink href={site.socials[3].url}>Medium</TextLink>
                                </p>
                            </div>
                            <Hairline />
                        </div>
                        <div style={{ marginTop: 'var(--space-8)' }}>
                            <p className="mono-xs">Stack</p>
                            <p className="lede" style={{ marginTop: 'var(--space-3)', color: 'var(--ink-2)' }}>
                                {site.stackIntro}
                            </p>
                            <div style={{ marginTop: 'var(--space-5)' }}>
                                <Hairline />
                                {site.stack.map((row) => (
                                    <div key={row.group}>
                                        <div className="stack-row">
                                            <p className="mono">{row.group}</p>
                                            <p className="stack-items d2">
                                                {row.items.map((item, index) => (
                                                    <span key={item}>
                                                        {index > 0 ? <span style={{ color: 'var(--ink-2)' }}> / </span> : null}
                                                        <span className="stack-item">{item}</span>
                                                    </span>
                                                ))}
                                            </p>
                                        </div>
                                        <Hairline />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
