import { ImageResponse } from 'next/og';

export const alt = 'Chethana - Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PROJECTS = [
    { index: '01', name: 'TheRootFood.com', tag: 'Full Stack' },
    { index: '02', name: 'TrinetraAI', tag: 'Computer Vision' },
    { index: '03', name: 'tarang4all', tag: 'Signal + AI' },
];

export default function OpenGraphImage() {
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
                                width: 54,
                                height: 54,
                                borderRadius: 12,
                                border: '2px solid rgba(180, 161, 251, 0.5)',
                                background: '#140C23',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 24,
                                fontWeight: 900,
                                color: '#EDECF1',
                            }}
                        >
                            CG
                        </div>
                        <div style={{ fontSize: 20, letterSpacing: 3, textTransform: 'uppercase', color: '#B4A1FB' }}>
                            Chethana - Portfolio
                        </div>
                    </div>
                    <div
                        style={{
                            padding: '8px 16px',
                            border: '1px solid rgba(237, 236, 241, 0.24)',
                            fontSize: 16,
                            letterSpacing: 2,
                            textTransform: 'uppercase',
                            color: '#EDECF1',
                        }}
                    >
                        AI / Web3 / Full Stack Dev
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ fontSize: 82, fontWeight: 900, letterSpacing: -3, lineHeight: 0.95 }}>Chethana G.</div>
                    <div style={{ fontSize: 28, color: 'rgba(237, 236, 241, 0.74)', lineHeight: 1.35, maxWidth: 880 }}>
                        Building across AI, Web3, and full stack engineering while shaping visual stories.
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        gap: 20,
                        paddingTop: 28,
                        borderTop: '1px solid rgba(237, 236, 241, 0.16)',
                        width: '100%',
                    }}
                >
                    {PROJECTS.map((item) => (
                        <div
                            key={item.index}
                            style={{
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 6,
                                padding: '16px 20px',
                                border: '1px solid rgba(237, 236, 241, 0.14)',
                                background: 'rgba(20, 12, 35, 0.72)',
                            }}
                        >
                            <div style={{ display: 'flex', fontSize: 14, letterSpacing: 2, color: '#B4A1FB' }}>
                                {`${item.index} · ${item.tag}`}
                            </div>
                            <div style={{ fontSize: 24, fontWeight: 700, color: '#EDECF1' }}>{item.name}</div>
                        </div>
                    ))}
                </div>
            </div>
        ),
        { ...size },
    );
}
