import { TextLink } from '@/components/instrument/primitives';
import { work, type WorkProject } from '@/content/work';
import Image from 'next/image';
import Link from 'next/link';

const SECTIONS = ['Problem', 'Approach', 'Built', 'Architecture', 'Challenge'] as const;

export function CaseStudy({ project, next }: { project: WorkProject; next: WorkProject }) {
    const blocks = [
        project.caseStudy.problem ? { id: 'problem', label: 'Problem', body: project.caseStudy.problem } : null,
        project.caseStudy.approach ? { id: 'approach', label: 'Approach', body: project.caseStudy.approach } : null,
        project.caseStudy.built?.length ? { id: 'built', label: 'Built', items: project.caseStudy.built } : null,
        project.caseStudy.architecture?.length ? { id: 'architecture', label: 'Architecture', items: project.caseStudy.architecture } : null,
        project.caseStudy.challenge ? { id: 'challenge', label: 'Challenge', body: project.caseStudy.challenge } : null,
    ].filter((block): block is NonNullable<typeof block> => Boolean(block));

    return (
        <article className="shell" style={{ paddingTop: 'calc(var(--header-h) + var(--space-7))', paddingBottom: 'var(--section-pad)' }}>
            <div className="case-top-bar">
                <Link className="mono-xs case-back-link" href="/#work" aria-label="Return to Selected Work">
                    ← All work
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <span className="meta-badge">{project.links.live ? 'DEPLOYED' : 'SYSTEM'}</span>
                    <p className="mono-xs" style={{ margin: 0 }}>
                        {project.index} / 0{work.length}
                    </p>
                </div>
            </div>
            <h1 className="d1" style={{ fontSize: 'var(--fs-d1-case)', marginTop: 'var(--space-6)' }}>
                {project.title}
            </h1>
            <p className="d2" style={{ marginTop: 'var(--space-4)', maxWidth: '28ch' }}>
                {project.tagline}
            </p>
            <div className="meta-table" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', marginTop: 'var(--space-7)' }}>
                <div>
                    <p className="mono-xs">Year</p>
                    <p>{project.year}</p>
                </div>
                <div>
                    <p className="mono-xs">Role</p>
                    <p>{project.role}</p>
                </div>
                <div>
                    <p className="mono-xs">Stack</p>
                    <p>{project.stack.join(' / ')}</p>
                </div>
                <div>
                    <p className="mono-xs">Links</p>
                    <p style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        {project.links.github ? <TextLink href={project.links.github}>GitHub ↗</TextLink> : null}
                        {project.links.live ? <TextLink href={project.links.live}>Live ↗</TextLink> : null}
                    </p>
                </div>
            </div>
            <div className={`case-hero${project.fit === 'contain' ? ' contain' : ''}`}>
                <Image src={project.cover} alt={project.coverAlt} fill sizes="(min-width: 1680px) 1584px, 100vw" priority />
            </div>
            <div className="case-body">
                <aside className="case-rail" aria-label="Case study sections">
                    {blocks.map((block, idx) => (
                        <a key={block.id} className="mono-xs" href={`#${block.id}`}>
                            {`0${idx + 1} · ${block.label}`}
                        </a>
                    ))}
                </aside>
                <div className="case-main">
                    {blocks.map((block, idx) => (
                        <section key={block.id} id={block.id}>
                            <h2 className="mono">
                                <span className="case-section-idx">{`0${idx + 1}`}</span>
                                {block.label}
                            </h2>
                            {'body' in block && block.body ? <p className="lede" style={{ marginTop: 'var(--space-4)' }}>{block.body}</p> : null}
                            {'items' in block && block.items ? (
                                <ul>
                                    {block.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            ) : null}
                        </section>
                    ))}
                    <Link className="work-row" href={`/work/${next.slug}`} aria-label={`Next project: ${next.title}`} style={{ paddingInline: 0 }}>
                        <span className="mono-xs">Next</span>
                        <span className="d1" style={{ gridColumn: '2 / -1' }}>
                            {next.title} →
                        </span>
                    </Link>
                </div>
            </div>
            <p className="sr-only">{SECTIONS.join(', ')}</p>
        </article>
    );
}
