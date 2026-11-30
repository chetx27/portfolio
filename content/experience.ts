export type ExperienceRole = {
    title: string;
    start: string;
    end: string | null;
    description?: string;
    tags?: string[];
};

export type ExperienceEntry = {
    org: string;
    location?: string;
    mode?: string;
    roles: ExperienceRole[];
};

export const experience: ExperienceEntry[] = [
    {
        org: 'McKinsey.org',
        location: 'Bengaluru',
        mode: 'Remote',
        roles: [
            {
                title: 'Forward Graduate',
                start: '2026-04-01',
                end: null,
                description:
                    'Selected for McKinsey.org Forward, a leadership program focused on problem-solving, systems thinking, and building solutions for real-world challenges.',
            },
        ],
    },
    {
        org: 'Dora DAO',
        mode: 'Remote',
        roles: [
            {
                title: 'Girls Who Yap Fellow 2026',
                start: '2026-07-01',
                end: null,
                description:
                    'Building AI projects in public — documenting the process, sharing learnings, and contributing to an open builder community.',
                tags: ['AI', 'Building in public'],
            },
        ],
    },
    {
        org: 'TEDxCITBengaluru',
        location: 'Bengaluru',
        mode: 'On-site',
        roles: [
            {
                title: 'Media Team',
                start: '2025-10-01',
                end: null,
                description:
                    'Producing visual content and media assets for TEDx events — filming, editing, and shaping how ideas are presented on stage and online.',
            },
        ],
    },
    {
        org: 'SheFi',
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
    {
        org: 'GirlScript Summer of Code',
        location: 'Bengaluru',
        mode: 'Hybrid',
        roles: [
            {
                title: 'Campus Ambassador',
                start: '2025-07-01',
                end: '2025-10-01',
                description: 'Drove open-source participation on campus — workshops, GSSoC promotion, community outreach.',
                tags: ['Open-source', 'Social media'],
            },
        ],
    },
    {
        org: 'GDG Cambridge Institute of Technology',
        location: 'Bengaluru',
        mode: 'On-site',
        roles: [
            {
                title: 'Curator',
                start: '2025-09-01',
                end: '2025-10-01',
                description:
                    'Curated developer events and speaker lineups for GDG CIT — planning sessions, coordinating logistics, and shaping event programming.',
            },
            {
                title: 'Social Media Lead',
                start: '2024-10-01',
                end: '2025-10-01',
                description:
                    "Led GDG CIT's social presence for a year — content strategy, event promotion, and growing the local developer community online.",
                tags: ['Social media'],
            },
        ],
    },
];
