import { getWork, work } from '@/content/work';
import { ImageResponse } from 'next/og';

export const alt = 'Chethana - Portfolio Case Study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
    return work.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getWork(slug) ?? work[0];

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#0C0513',
                    color: '#EDECF1',
                    padding: '56px 68px',
                    border: '1px solid rgba(180, 161, 251, 0.24)',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                        <div
                            style={{
                                width: 52,
                                height: 52,
                                borderRadius: 12,
                                border: '2px solid rgba(180, 161, 251, 0.5)',
                                background: '#140C23',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 22,
                                fontWeight: 900,
                                color: '#EDECF1',
                            }}
                        >
                            CG
                        </div>
                        <div style={{ fontSize: 18, letterSpacing: 3, textTransform: 'uppercase', color: '#B4A1FB' }}>
                            Chethana - Portfolio
                        </div>
                    </div>
                    <div style={{ fontSize: 18, letterSpacing: 2, textTransform: 'uppercase', color: '#B4A1FB' }}>
                        {`Case ${project.index} / 0${work.length}`}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ fontSize: 74, fontWeight: 900, letterSpacing: -2, lineHeight: 0.98 }}>{project.title}</div>
                    <div style={{ fontSize: 26, color: 'rgba(237, 236, 241, 0.76)', lineHeight: 1.35, maxWidth: 940 }}>
                        {project.tagline}
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        paddingTop: 24,
                        borderTop: '1px solid rgba(237, 236, 241, 0.16)',
                    }}
                >
                    <div style={{ display: 'flex', gap: 12 }}>
                        {project.stack.slice(0, 4).map((tech) => (
                            <div
                                key={tech}
                                style={{
                                    display: 'flex',
                                    padding: '8px 14px',
                                    border: '1px solid rgba(180, 161, 251, 0.35)',
                                    background: 'rgba(20, 12, 35, 0.72)',
                                    fontSize: 16,
                                    color: '#EDECF1',
                                }}
                            >
                                {tech}
                            </div>
                        ))}
                    </div>
                    <div style={{ fontSize: 16, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(237, 236, 241, 0.65)' }}>
                        {String(project.year)}
                    </div>
                </div>
            </div>
        ),
        { ...size },
    );
}
