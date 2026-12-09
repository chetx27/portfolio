'use client';

import { GlitchText } from '@/components/instrument/GlitchText';
import { MAILTO, site } from '@/content/site';
import { useState } from 'react';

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

    const contactLinks = [
        { idx: '01', label: 'GitHub', href: 'https://github.com/chetx27', external: true },
        { idx: '02', label: 'LinkedIn', href: 'https://www.linkedin.com/in/chetx27/', external: true },
        { idx: '03', label: 'Medium', href: 'https://medium.com/@chetx27', external: true },
        { idx: '04', label: 'Write an email', href: MAILTO, external: false },
    ];

    return (
        <section id="contact" className="contact-chapter" aria-label="Contact">
            <div className="ribbon-wrap" aria-hidden="true">
                <div className="ribbon ribbon-solid">
                    <div className="ribbon-track">
                        {[0, 1].map((dup) => (
                            <span key={dup}>
                                WEB DEV &nbsp;·&nbsp; FULL STACK &nbsp;·&nbsp; AI SYSTEMS &nbsp;·&nbsp; VIDEO EDITING &nbsp;·&nbsp; MEDIA LEAD &nbsp;·&nbsp;{' '}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="ribbon ribbon-outline">
                    <div className="ribbon-track is-reverse">
                        {[0, 1].map((dup) => (
                            <span key={dup}>
                                AVAILABLE FOR WORK &nbsp;✦&nbsp; BENGALURU &nbsp;✦&nbsp; AVAILABLE FOR WORK &nbsp;✦&nbsp;{' '}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="chapter contact-inner">
                <div className="kicker">
                    <span className="kicker-box">08</span>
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

                <div className="contact-status-pill mono-xs">
                    <span className="status-dot" aria-hidden="true" />
                    <span>AVAILABLE FOR NEW PROJECTS &amp; ROLES</span>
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

                <nav className="contact-links-bar" aria-label="Social and email links">
                    {contactLinks.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noreferrer noopener' : undefined}
                            data-selbox
                            data-sel-padx="8"
                            data-sel-pady="6"
                            onPointerEnter={() => setHoverLink(item.label)}
                            onPointerLeave={() => setHoverLink((prev) => (prev === item.label ? null : prev))}
                        >
                            <span className="mono-xs">{item.idx}</span>
                            <GlitchText text={item.label} play={hoverLink === item.label} speed={22} />
                            <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </nav>
            </div>
        </section>
    );
}
