import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Anton, Instrument_Serif, Inter, JetBrains_Mono, Pixelify_Sans } from 'next/font/google';
import { Cursor } from '@/components/layout/Cursor';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Preloader } from '@/components/layout/Preloader';
import { SectionIndex } from '@/components/layout/SectionIndex';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { TelemetryBar } from '@/components/layout/TelemetryBar';
import { SAME_AS, SITE_URL } from '@/lib/data/socials';
import '@/styles/globals.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap', preload: true });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap', preload: true });
const pixel = Pixelify_Sans({ weight: '700', subsets: ['latin'], variable: '--font-pixel', display: 'swap', preload: false });
const serif = Instrument_Serif({
    weight: '400',
    style: 'italic',
    subsets: ['latin'],
    variable: '--font-serif',
    display: 'swap',
    preload: false,
});
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false });

const description = 'Full stack developer merging code and design. Builds beautiful, functional solutions that solve real problems.';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: 'chethanaportfolio',
    description,
    openGraph: {
        title: 'chethanaportfolio',
        description,
        url: SITE_URL,
        siteName: 'chethanaportfolio',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'chethanaportfolio',
        description,
    },
    icons: {
        icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
        shortcut: ['/favicon.svg'],
    },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Chethana G',
        url: SITE_URL,
        sameAs: SAME_AS,
    };

    return (
        <html lang="en">
            <body className={`${anton.variable} ${inter.variable} ${pixel.variable} ${serif.variable} ${mono.variable} antialiased`}>
                <a className="skip" href="#main">
                    Skip to content
                </a>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <div className="grain-fixed" aria-hidden="true" />
                <SmoothScroll>
                    <Nav />
                    <SectionIndex />
                    <Cursor />
                    <main id="main">{children}</main>
                    <Footer />
                    <TelemetryBar />
                    <Preloader />
                </SmoothScroll>
            </body>
        </html>
    );
}
