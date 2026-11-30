'use client';

import MoltenMetal from '@/components/MoltenMetal/MoltenMetal';
import { SPOTIFY_EMBED, SOCIALS } from '@/lib/data/socials';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const spotify = SOCIALS.find((item) => item.label === 'Spotify');

export function Music() {
    const reduced = useReducedMotion();

    return (
        <section id="music" data-surface="ink" className="surface-ink section" aria-labelledby="music-title">
            <div className="shell">
                <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10">
                    <MoltenMetal
                        color1="#140C23"
                        color2="#B4A1FB"
                        color3="#EDECF1"
                        speed={reduced ? 0 : 0.35}
                        scale={4}
                        detail={3}
                        glow={1.6}
                        opacity={0.95}
                        mouseInteraction={false}
                        className="!absolute inset-0"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-ink-0/10" />
                    <div className="relative z-[1] grid min-h-[320px] gap-4 p-4 md:gap-5 md:p-6 lg:grid-cols-12">
                        <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl md:p-8 lg:col-span-5">
                            <div>
                                <p className="meta mb-3 text-legacy">On Spotify</p>
                                <h2 id="music-title" className="display text-4xl text-text-1 md:text-5xl">
                                    my <span className="text-legacy">soundtrack</span>
                                </h2>
                                <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-2">
                                    What I listen to while building, debugging, and shipping. A small window into the person behind the code.
                                </p>
                            </div>
                            <div className="mt-8 flex h-16 items-end gap-1" aria-hidden="true">
                                {Array.from({ length: 24 }).map((_, index) => (
                                    <span
                                        key={index}
                                        className="music-bar w-1.5 origin-bottom rounded-full bg-legacy"
                                        style={{
                                            height: `${30 + (index % 5) * 12}%`,
                                            animation: reduced ? undefined : `pixel-bob 0.9s steps(4) ${index * 0.08}s infinite`,
                                        }}
                                    />
                                ))}
                            </div>
                            {spotify ? (
                                <a href={spotify.href} target="_blank" rel="noreferrer noopener" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-legacy">
                                    <SpotifyIcon />
                                    Follow on Spotify
                                </a>
                            ) : null}
                        </div>
                        <div className="flex min-h-[280px] flex-col overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-xl lg:col-span-7">
                            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <SpotifyIcon />
                                    <span className="meta text-text-2">Now playing</span>
                                </div>
                                {spotify ? (
                                    <a href={spotify.href} target="_blank" rel="noreferrer noopener" className="meta text-legacy">
                                        @chetx27
                                    </a>
                                ) : null}
                            </div>
                            <iframe
                                src={SPOTIFY_EMBED}
                                title="Spotify player"
                                className="min-h-[232px] w-full flex-1 border-0 bg-transparent"
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SpotifyIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
    );
}
