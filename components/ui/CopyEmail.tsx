'use client';

import { EMAIL, MAILTO } from '@/lib/data/socials';
import { useState } from 'react';

export function CopyEmail() {
    const [copied, setCopied] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                className="display text-left text-[clamp(1.4rem,4vw,3.4rem)] leading-none break-all"
                onClick={async () => {
                    try {
                        await navigator.clipboard.writeText(EMAIL);
                        setCopied(true);
                        window.setTimeout(() => setCopied(false), 1500);
                    } catch {
                        setCopied(false);
                    }
                }}
            >
                {EMAIL}
            </button>
            <a href={MAILTO} className="meta mt-4 inline-flex min-h-11 items-center text-signal">
                Open mail
            </a>
            {copied ? (
                <p role="status" className="pixel absolute -top-8 left-0 bg-acid px-2 py-1 text-ink-0">
                    COPIED
                </p>
            ) : null}
        </div>
    );
}
