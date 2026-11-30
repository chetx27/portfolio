'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { MoveUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

const COLORS = [
    'bg-primary text-primary-foreground',
    'bg-secondary text-secondary-foreground',
    'bg-accent text-accent-foreground',
    'bg-primary text-primary-foreground',
    'bg-foreground text-background',
    'bg-secondary text-secondary-foreground',
    'bg-primary text-primary-foreground',
];

const MENU_LINKS = [
    { name: 'Home', url: '/' },
    { name: 'About Me', url: '/#about-me' },
    { name: 'Experience', url: '/#my-experience' },
    { name: 'Projects', url: '/#selected-projects' },
    { name: 'Music', url: '/#music' },
    { name: 'Blog', url: '/#blog' },
    { name: 'Contact', url: '/#contact' },
];

const TOP_LINKS = [
    { name: 'About', url: '/#about-me' },
    { name: 'Projects', url: '/#selected-projects' },
    { name: 'Writing', url: '/#blog' },
    { name: 'Contact', url: '/#contact' },
];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    return (
        <>
            {/* Bulse-style top bar — original palette */}
            <header className="sticky top-0 z-[4] border-b border-border/50 bg-background/90 backdrop-blur-md">
                <div className="container flex h-14 md:h-16 items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => router.push('/')}
                        className="font-anton text-xl md:text-2xl tracking-tight text-foreground hover:text-primary transition-colors"
                    >
                        Chethana
                    </button>

                    <nav className="hidden md:flex items-center gap-8">
                        {TOP_LINKS.map((link) => (
                            <button
                                key={link.name}
                                type="button"
                                onClick={() => router.push(link.url)}
                                className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-primary transition-colors"
                            >
                                {link.name}
                            </button>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a
                            href={`mailto:${GENERAL_INFO.email}`}
                            className="nav-cta hidden sm:inline-flex"
                        >
                            Let&apos;s Talk
                            <MoveUpRight size={12} />
                        </a>
                        <button
                            type="button"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            className={cn('group relative size-11 shrink-0')}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <span
                                className={cn(
                                    'inline-block w-3/5 h-0.5 bg-foreground absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 -translate-y-[5px]',
                                    {
                                        'rotate-45 -translate-y-1/2': isMenuOpen,
                                        'md:group-hover:rotate-12': !isMenuOpen,
                                    },
                                )}
                            />
                            <span
                                className={cn(
                                    'inline-block w-3/5 h-0.5 bg-foreground absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 translate-y-[5px]',
                                    {
                                        '-rotate-45 -translate-y-1/2': isMenuOpen,
                                        'md:group-hover:-rotate-12': !isMenuOpen,
                                    },
                                )}
                            />
                        </button>
                    </div>
                </div>
            </header>

            <div
                className={cn(
                    'overlay fixed inset-0 z-[2] bg-black/70 transition-all duration-150',
                    {
                        'opacity-0 invisible pointer-events-none': !isMenuOpen,
                    },
                )}
                onClick={() => setIsMenuOpen(false)}
            />

            <div
                className={cn(
                    'fixed top-0 right-0 h-[100dvh] w-[500px] max-w-[calc(100vw-3rem)] transform translate-x-full transition-transform duration-700 z-[3] overflow-hidden gap-y-14',
                    'flex flex-col lg:justify-center py-10',
                    { 'translate-x-0': isMenuOpen },
                )}
            >
                <div
                    className={cn(
                        'fixed inset-0 scale-150 translate-x-1/2 rounded-[50%] bg-background-light duration-700 delay-150 z-[-1]',
                        {
                            'translate-x-0': isMenuOpen,
                        },
                    )}
                />

                <div className="grow flex md:items-center w-full max-w-[300px] mx-8 sm:mx-auto">
                    <div className="flex gap-10 lg:justify-between max-lg:flex-col w-full">
                        <div className="max-lg:order-2">
                            <p className="text-muted-foreground mb-5 md:mb-8">
                                SOCIAL
                            </p>
                            <ul className="space-y-3">
                                {SOCIAL_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-lg capitalize hover:underline"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="text-muted-foreground mb-5 md:mb-8">
                                MENU
                            </p>
                            <ul className="space-y-3">
                                {MENU_LINKS.map((link, idx) => (
                                    <li key={link.name}>
                                        <button
                                            onClick={() => {
                                                router.push(link.url);
                                                setIsMenuOpen(false);
                                            }}
                                            className="group text-xl flex items-center gap-3"
                                        >
                                            <span
                                                className={cn(
                                                    'size-3.5 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-[200%] transition-all',
                                                    COLORS[idx],
                                                )}
                                            >
                                                <MoveUpRight
                                                    size={8}
                                                    className="scale-0 group-hover:scale-100 transition-all"
                                                />
                                            </span>
                                            {link.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="w-full max-w-[300px] mx-8 sm:mx-auto">
                    <p className="text-muted-foreground mb-4">GET IN TOUCH</p>
                    <a href={`mailto:${GENERAL_INFO.email}`}>
                        {GENERAL_INFO.email}
                    </a>
                </div>
            </div>
        </>
    );
};

export default Navbar;
