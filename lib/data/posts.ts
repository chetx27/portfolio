export type Post = {
    title: string;
    url: string;
    date: string;
    readTime: string;
    tags: string[];
    excerpt: string;
    image?: string;
};

export const FALLBACK_POSTS: Post[] = [
    {
        title: 'so… is vibecoding actually making us dumber?',
        url: 'https://medium.com/@chetx27/so-is-vibecoding-actually-making-us-dumber-81d5f0a8a04b',
        date: 'Jun 21, 2026',
        readTime: '4 min',
        tags: ['Vibe Coding', 'Tech'],
        excerpt:
            'Being an engineering major, I use AI to code — and I started asking an uncomfortable question: am I actually learning anything?',
    },
    {
        title: "Why Is Gen Z Behind Every Trend? (And Why They're Also the First to Kill It)",
        url: 'https://medium.com/@chetx27/why-is-gen-z-behind-every-trend-and-why-theyre-also-the-first-to-kill-it-ab9fbd887ed8',
        date: 'May 30, 2026',
        readTime: '4 min',
        tags: ['Gen Z', 'Culture'],
        excerpt:
            "Blink and it's already over. One week it's office siren, the next tomato girl summer — Gen Z doesn't follow trends, they are the trend machine.",
    },
];
