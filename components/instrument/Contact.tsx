'use client';

import { site } from '@/content/site';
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
        <section id="contact" className="chapter">
            <div className="kicker">
                <span>09</span>
                <span>Contact</span>
            </div>
            <h2 className="display">Write to me</h2>
            <p className="lede">{site.contactLine}</p>
            <p className="mono" style={{ marginTop: 18 }}>
                <span style={{ color: 'var(--lavender)' }}>● </span>
                {site.status}
            </p>
            <button type="button" className="contact-email" onClick={copy}>
                {copied ? 'Copied' : site.email}
            </button>
            <p className="sr-live" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                {copied ? 'Copied' : ''}
            </p>
            <div className="socials">
                {site.socials
                    .filter((item) => item.label !== 'Spotify')
                    .map((item) => (
                        <a key={item.label} href={item.url} target="_blank" rel="noreferrer noopener">
                            {item.label} ↗
                        </a>
                    ))}
            </div>
        </section>
    );
}
