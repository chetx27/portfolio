import { Hairline, SectionHeader } from '@/components/instrument/primitives';
import { experience } from '@/content/experience';
import { formatRange } from '@/content/format';

export function Experience() {
    return (
        <section id="experience" className="section">
            <div className="shell">
                <SectionHeader index="03" label="Experience" title="Experience" />
                <div style={{ marginTop: 'var(--space-7)' }}>
                    {experience.map((entry) => (
                        <article key={entry.org}>
                            <Hairline />
                            {entry.roles.map((role, index) => (
                                <div key={role.title} className={`exp-grid${index > 0 ? ' exp-sub' : ''}`}>
                                    <p className="exp-dates mono-xs">{formatRange(role.start, role.end)}</p>
                                    <div className="exp-org">
                                        {index === 0 ? <p style={{ fontWeight: 500, fontSize: 18 }}>{entry.org}</p> : null}
                                        <p style={{ color: 'var(--ink-2)', fontSize: 15, marginTop: index === 0 ? 'var(--space-1)' : 0 }}>{role.title}</p>
                                        {index === 0 && (entry.location || entry.mode) ? (
                                            <p className="mono-xs" style={{ marginTop: 'var(--space-2)' }}>
                                                {[entry.location, entry.mode].filter(Boolean).join(' / ')}
                                            </p>
                                        ) : null}
                                    </div>
                                    <p className="exp-copy">{role.description}</p>
                                    <p className="exp-tags mono-xs">{role.tags?.join(' / ')}</p>
                                </div>
                            ))}
                        </article>
                    ))}
                    <Hairline />
                </div>
            </div>
        </section>
    );
}
