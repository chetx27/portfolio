import { ImageResponse } from 'next/og';

export const alt = 'chethanaportfolio';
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
                    background: '#050505',
                    color: '#F4F3EF',
                    padding: 64,
                }}
            >
                <div style={{ display: 'flex', fontSize: 84, letterSpacing: -1 }}>CHETHANA</div>
                <div style={{ display: 'flex', marginTop: 16, color: '#DFFF00', fontSize: 40 }}>BUILT WEIRD. SHIPS CLEAN.</div>
            </div>
        ),
        { ...size },
    );
}
