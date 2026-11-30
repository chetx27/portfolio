import { ImageResponse } from 'next/og';

export const alt = 'Chethana G';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    background: '#ECE9E1',
                    color: '#14130F',
                    padding: 72,
                }}
            >
                <div style={{ width: 180, height: 4, background: '#E8410F', marginBottom: 28 }} />
                <div style={{ fontSize: 84, letterSpacing: -2, lineHeight: 0.9 }}>Chethana G.</div>
                <div style={{ marginTop: 24, fontSize: 24, letterSpacing: 1, textTransform: 'uppercase' }}>
                    Computer vision, signal pipelines, full stack
                </div>
            </div>
        ),
        { ...size },
    );
}
