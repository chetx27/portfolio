'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { MAILTO, site } from '@/content/site';
import { useState } from 'react';

const PLATFORM_CARDS = [
    { idx: '01', label: 'GitHub', handle: 'chetx27', href: 'https://github.com/chetx27', external: true },
    { idx: '02', label: 'LinkedIn', handle: '/in/chetx27', href: 'https://www.linkedin.com/in/chetx27/', external: true },
    { idx: '03', label: 'Medium', handle: '@chetx27', href: 'https://medium.com/@chetx27', external: true },
    { idx: '04', label: 'Discord', handle: '@chetx27', href: 'https://discord.com/users/chetx27', external: true },
    {
        idx: '05',
        label: 'Spotify',
        handle: 'Playlist',
        href: 'https://open.spotify.com/user/olwfu6bl1rglx7q45fjf1b643?si=a30d15303f474047',
        external: true,
    },
    { idx: '06', label: 'Direct Email', handle: 'Send mail', href: MAILTO, external: false },
];

export function Contact() {
    const [copied, setCopied] = useState(false);
    const [hoverLink, setHoverLink] = useState<string | null>(null);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
        } catch {
            const input = document.createElement('input');
            input.value = site.email;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };

    return (
        <section id="contact" className="contact-chapter" aria-label="Contact">
            <div className="ribbon-wrap" aria-hidden="true">
                <div className="ribbon ribbon-solid">
                    <div className="ribbon-track">
                        {[0, 1].map((dup) => (
                            <span key={dup}>
                                AI SYSTEMS &nbsp;·&nbsp; WEB3 &nbsp;·&nbsp; FULL STACK &nbsp;·&nbsp; VISUAL STORYTELLING &nbsp;·&nbsp;{' '}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="ribbon ribbon-outline">
                    <div className="ribbon-track is-reverse">
                        {[0, 1].map((dup) => (
                            <span key={dup}>
                                OPEN TO COLLABORATIONS &nbsp;✦&nbsp; BUILDING FOR THE WEB &nbsp;✦&nbsp; SHIPPING CRAFT &nbsp;✦&nbsp;{' '}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="chapter contact-inner">
                <div className="kicker">
                    <span className="kicker-box">09</span>
                    <span>Contact</span>
                </div>

                <div className="contact-head">
                    <h2 className="contact-display">
                        NEXT FRAME:
                        <br />
                        YOURS<span className="work-dot" aria-hidden="true" />
                    </h2>
                    <p className="contact-note">{site.contactLine}</p>
                </div>

                <button
                    type="button"
                    className="contact-email"
                    onClick={copy}
                    data-selbox
                    data-sel-padx="12"
                    data-sel-pady="8"
                    data-cursor="open"
                    data-cursor-label={copied ? 'COPIED' : 'COPY'}
                >
                    {copied ? 'copied to clipboard ✓' : site.email}
                </button>
                <p className="sr-live" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                    {copied ? 'Copied' : ''}
                </p>

                <nav className="contact-platforms" aria-label="All platforms and contact links">
                    {PLATFORM_CARDS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noreferrer noopener' : undefined}
                            className="platform-card"
                            data-cursor="open"
                            data-cursor-label="OPEN"
                            data-selbox
                            data-sel-padx="6"
                            data-sel-pady="6"
                            onPointerEnter={() => setHoverLink(item.label)}
                            onPointerLeave={() => setHoverLink((prev) => (prev === item.label ? null : prev))}
                        >
                            <div className="platform-card-top mono-xs">
                                <span>{item.idx}</span>
                                <span aria-hidden="true">↗</span>
                            </div>
                            <strong className="platform-card-name">
                                <GlitchText text={item.label} play={hoverLink === item.label} speed={20} />
                            </strong>
                            <span className="platform-card-handle mono-xs">{item.handle}</span>
                        </a>
                    ))}
                </nav>
            </div>
        </section>
    );
}
