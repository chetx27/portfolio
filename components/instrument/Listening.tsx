'use client';

import { Hairline } from '@/components/instrument/primitives';
import { site } from '@/content/site';
import { useState } from 'react';

export function Listening() {
    const [open, setOpen] = useState(false);

    return (
        <div style={{ marginTop: 'var(--space-8)' }}>
            <Hairline />
            <div className="listen">
            <p className="mono">Listening</p>
            <div>
                <p>{site.listeningLine}</p>
                {open ? (
                    <iframe className="player" title="Spotify player" src={site.spotifyEmbed} loading="lazy" style={{ marginTop: 'var(--space-4)' }} />
                ) : (
                    <button type="button" className="text-btn" data-cursor="Play" style={{ marginTop: 'var(--space-3)' }} onClick={() => setOpen(true)}>
                        Load player
                    </button>
                )}
                <p style={{ marginTop: 'var(--space-3)' }}>
                    <a className="text-link ext" href={site.socials[4].url} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                        Open Spotify
                    </a>
                </p>
            </div>
            </div>
        </div>
    );
}
