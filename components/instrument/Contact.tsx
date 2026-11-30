'use client';

import { SectionHeader } from '@/components/instrument/primitives';
import { MAILTO, site } from '@/content/site';
import { useState } from 'react';

export function Contact() {
    const [copied, setCopied] = useState(false);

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
        window.setTimeout(() => setCopied(false), 1600);
    };

    return (
        <section id="contact" className="section ink-block">
            <div className="shell">
                <SectionHeader index="05" label="Contact" title="Write to me." />
                <p className="lede" style={{ marginTop: 'var(--space-6)' }}>
                    {site.contactLine}
                </p>
                <button type="button" className="email-link d1" data-cursor={copied ? 'Copied' : 'Copy'} onClick={copy} style={{ marginTop: 'var(--space-7)', textAlign: 'left' }}>
                    {site.email}
                </button>
                <p className="sr-live" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                    {copied ? 'Copied' : ''}
                </p>
                <p style={{ marginTop: 'var(--space-4)' }}>
                    <a className="text-link ext" href={MAILTO}>
                        Open in mail app
                    </a>
                </p>
                <div style={{ marginTop: 'var(--space-8)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--gutter)' }}>
                    {site.socials.map((item) => (
                        <a key={item.label} className="social-row" href={item.url} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                            <span className="mono-xs">{item.label}</span>
                            <span>
                                {item.handle} <span aria-hidden="true">↗</span>
                            </span>
                        </a>
                    ))}
                </div>
            </div>
            {copied ? <p className="toast mono">Copied</p> : null}
        </section>
    );
}
