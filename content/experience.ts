export type ExperienceRole = {
    title: string;
    start?: string;
    end?: string | null;
    description?: string;
    tags?: string[];
};

export type ExperienceEntry = {
    org: string;
    location?: string;
    mode?: string;
    roles: ExperienceRole[];
};

export type LinkedInHighlight = {
    index: string;
    title: string;
    org: string;
    summary: string;
    image: string;
    url: string;
};

export const experience: ExperienceEntry[] = [
    {
        org: 'Samsung Innovation Campus',
        location: 'Bengaluru',
        roles: [
            {
                title: 'Trainee',
                end: null,
                description:
                    'Hands-on engineering track focused on applied algorithms, Python systems, and structured technical problem-solving.',
                tags: ['Engineering', 'Python'],
            },
        ],
    },
    {
        org: 'TEDxCITBengaluru',
        location: 'Bengaluru',
        roles: [
            {
                title: 'Media Team',
                start: '2025-01-01',
                end: '2026-11-01',
                description:
                    'Filming, rhythmic editing, color grading, and stage storytelling for speaker campaigns and live event visuals.',
                tags: ['Video Editing', 'Stage Visuals', 'Color'],
            },
        ],
    },
    {
        org: 'GDG Cambridge Institute of Technology',
        location: 'Bengaluru',
        roles: [
            {
                title: 'Media Content Lead',
                start: '2024-10-01',
                end: '2025-10-01',
                description:
                    'Directed GDG CIT visual content strategy — producing launch reels, event coverage, and community media campaigns.',
                tags: ['Media Lead', 'Content Strategy', 'Reels'],
            },
            {
                title: 'Event Lead',
                start: '2025-10-01',
                description:
                    'Planned developer sessions, speaker programming, and community operations across campus technical events.',
                tags: ['Community', 'Operations'],
            },
        ],
    },
    {
        org: 'McKinsey.org',
        location: 'Bengaluru',
        mode: 'Remote',
        roles: [
            {
                title: 'Forward Graduate',
                start: '2026-04-01',
                description:
                    'Selected for McKinsey.org Forward, a leadership program focused on problem-solving, systems thinking, and building solutions for real-world challenges.',
                tags: ['Systems Thinking', 'Leadership'],
            },
        ],
    },
    {
        org: 'SheFi',
        mode: 'Remote',
        roles: [
            {
                title: 'SheFi Scholar 2026',
                start: '2026-01-01',
                end: '2026-04-01',
                description: 'Hands-on exploration of Web3, DeFi protocols, and blockchain infrastructure.',
                tags: ['Web3', 'Blockchain'],
            },
            {
                title: 'SheFi Scholar 2025',
                start: '2025-10-01',
                end: '2025-12-01',
                description: 'Foundational Web3 education covering smart contracts, on-chain identity, and decentralized systems.',
                tags: ['Web3', 'Blockchain'],
            },
        ],
    },
];

export const linkedInHighlights: LinkedInHighlight[] = [
    {
        index: '01',
        title: 'Leading Media & Community at GDG CIT',
        org: 'GDG CIT // LINKEDIN POST',
        summary: 'Sharing the journey as Media Content Lead and Event Lead — building developer culture and event storytelling on campus.',
        image: '/memories/06-gdg-team.webp',
        url: 'https://lnkd.in/p/dPFkPTcD',
    },
    {
        index: '02',
        title: 'Shipping at ETHMumbai Hackathon',
        org: 'ETHMUMBAI // LINKEDIN POST',
        summary: 'Reflections from building Web3 prototypes live on the hackathon floor in Mumbai alongside fellow hackers.',
        image: '/memories/02-ethmumbai-team.webp',
        url: 'https://lnkd.in/p/dg38rbZB',
    },
];
