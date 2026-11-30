import type { Config } from 'tailwindcss';

export default {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                ink: {
                    0: 'var(--ink-0)',
                    1: 'var(--ink-1)',
                    2: 'var(--ink-2)',
                    3: 'var(--ink-3)',
                },
                line: {
                    DEFAULT: 'var(--line)',
                    strong: 'var(--line-strong)',
                },
                paper: {
                    1: 'var(--paper-1)',
                    2: 'var(--paper-2)',
                    line: 'var(--paper-line)',
                },
                acid: {
                    DEFAULT: 'var(--acid)',
                    dim: 'var(--acid-dim)',
                },
                signal: 'var(--signal)',
                coral: 'var(--coral)',
                text: {
                    1: 'var(--text-1)',
                    2: 'var(--text-2)',
                    3: 'var(--text-3)',
                },
                'on-paper': {
                    1: 'var(--on-paper-1)',
                    2: 'var(--on-paper-2)',
                },
                legacy: 'var(--legacy-accent)',
            },
            fontFamily: {
                anton: ['var(--font-anton)', 'sans-serif'],
                pixel: ['var(--font-pixel)', 'monospace'],
                serif: ['var(--font-serif)', 'Georgia', 'serif'],
                inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },
            borderRadius: {
                card: 'var(--r-card)',
                pill: 'var(--r-pill)',
                pixel: 'var(--r-pixel)',
            },
            transitionTimingFunction: {
                out: 'var(--ease-out)',
                io: 'var(--ease-io)',
            },
            transitionDuration: {
                1: 'var(--dur-1)',
                2: 'var(--dur-2)',
                3: 'var(--dur-3)',
                4: 'var(--dur-4)',
            },
            maxWidth: {
                site: '1440px',
            },
        },
    },
    plugins: [],
} satisfies Config;
