export type ExperienceRole = {
    title: string;
    start: string;
    end: string | null;
    description?: string;
    tags?: string[];
};

export type Experience = {
    org: string;
    code: string;
    location?: string;
    roles: ExperienceRole[];
};

export const EXPERIENCE: Experience[] = [
    {
        org: 'McKinsey.org',
        code: 'MK',
        location: 'Bengaluru, Remote',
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
        code: 'DD',
        location: 'Remote',
        roles: [
            {
                title: 'Girls Who Yap Fellow 2026',
                start: '2026-07-01',
                end: null,
                description:
                    'Building AI projects in public — documenting the process, sharing learnings, and contributing to an open builder community.',
                tags: ['AI', 'Building in Public'],
            },
        ],
    },
    {
        org: 'TEDxCITBengaluru',
        code: 'TX',
        location: 'Bengaluru, On-site',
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
        code: 'SF',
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
                description:
                    'Foundational Web3 education covering smart contracts, on-chain identity, and decentralized systems.',
                tags: ['Web3', 'Blockchain'],
            },
        ],
    },
    {
        org: 'GirlScript Summer of Code',
        code: 'GS',
        location: 'Bengaluru, Hybrid',
        roles: [
            {
                title: 'Campus Ambassador',
                start: '2025-07-01',
                end: '2025-10-01',
                description:
                    'Drove open-source participation on campus — workshops, GSSoC promotion, community outreach.',
                tags: ['Open-Source', 'Social Media'],
            },
        ],
    },
    {
        org: 'GDG Cambridge Institute of Technology',
        code: 'GD',
        location: 'Bengaluru, On-site',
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
                tags: ['Social Media Management'],
            },
        ],
    },
];

export function primaryRole(item: Experience): ExperienceRole {
    return [...item.roles].sort((a, b) => b.start.localeCompare(a.start))[0] ?? item.roles[0];
}
