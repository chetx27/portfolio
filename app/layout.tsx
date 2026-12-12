import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { CursorTracer } from '@/components/instrument/CursorTracer';
import { Footer } from '@/components/instrument/Footer';
import { GridOverlay } from '@/components/instrument/GridOverlay';
import { Header } from '@/components/instrument/Header';
import { SmoothScroll } from '@/components/instrument/SmoothScroll';
import { site, SITE_URL, SAME_AS } from '@/content/site';
import '@/styles/instrument.css';

const serif = Instrument_Serif({
    weight: '400',
    style: ['normal', 'italic'],
    subsets: ['latin'],
    variable: '--font-serif',
    display: 'swap',
    preload: true,
});

const sans = Geist({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
    preload: true,
});

const mono = Geist_Mono({
    subsets: ['latin'],
    variable: '--font-mono',
    display: 'swap',
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: 'Chethana - Portfolio',
    title: site.title,
    description: site.description,
    alternates: { canonical: SITE_URL },
    appleWebApp: {
        title: 'Chethana - Portfolio',
        statusBarStyle: 'black-translucent',
    },
    openGraph: {
        title: site.title,
        description: site.description,
        url: SITE_URL,
        siteName: 'Chethana - Portfolio',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: site.title,
        description: site.description,
    },
    icons: {
        icon: [
            { url: '/icon.svg', type: 'image/svg+xml' },
            { url: '/favicon.ico', sizes: '32x32' },
        ],
        shortcut: '/favicon.ico',
        apple: [{ url: '/apple-touch-icon.png' }],
    },
};

export const viewport: Viewport = {
    themeColor: '#0c0513',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                name: 'Chethana - Portfolio',
                url: SITE_URL,
            },
            {
                '@type': 'Person',
                name: 'Chethana G',
                jobTitle: site.role,
                url: SITE_URL,
                email: site.email,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: site.location,
                    addressCountry: site.country,
                },
                sameAs: SAME_AS,
            },
        ],
    };

    return (
        <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
            <head>
                <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap" />
            </head>
            <body>
                <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js')` }} />
                <a className="skip" href="#main">
                    Skip to content
                </a>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <SmoothScroll>
                    <Header />
                    <GridOverlay />
                    <CursorTracer />
                    <main id="main">{children}</main>
                    <Footer />
                </SmoothScroll>
            </body>
        </html>
    );
}
