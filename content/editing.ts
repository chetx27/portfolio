export type EditingItem = {
    index: string;
    slug: string;
    title: string;
    category: string;
    year: string;
    role: string;
    spec: string;
    description: string;
    badge: string;
    coverImage: string;
    videoUrl?: string;
    externalUrl?: string;
};

export const editingWork: EditingItem[] = [
    {
        index: '01',
        slug: 'chiguru-fest-recap',
        title: 'Chiguru College Fest Recap',
        category: 'Fest Edit // Playable Cut',
        year: '2025',
        role: 'Video Editor & Visual Storyteller',
        spec: '9:16 // STAGE & CROWD CUT',
        description:
            'High-energy recap cut built from stage performances, crowd reactions, and live festival momentum.',
        badge: 'VIDEO',
        coverImage: '/editing/chiguru-recap-cover.webp',
        videoUrl: '/editing/chiguru-recap.mp4',
    },
    {
        index: '02',
        slug: 'ig-gdg-reel-01',
        title: 'GDG CIT — Campus Media Reel',
        category: 'Instagram Reel // Cut 01',
        year: '2025',
        role: 'Media Content Lead — Filming & Pacing',
        spec: 'INSTAGRAM REEL',
        description:
            'Beat-synced community reel capturing speaker highlights, developer energy, and GDG campus atmosphere.',
        badge: 'IG REEL',
        coverImage: '/editing/ig-reel-01.jpg',
        externalUrl: 'https://www.instagram.com/reel/DIG1KnJzXNP/?evlk=MXMya3VrZHFsNTZiZw==',
    },
    {
        index: '03',
        slug: 'ig-chiguru-reel-02',
        title: 'Chiguru 2026 — Fest Reel',
        category: 'Instagram Reel // Cut 02',
        year: '2026',
        role: 'Editor & Velocity Pacing',
        spec: 'INSTAGRAM REEL',
        description:
            'Fast-paced velocity cut engineered around audio transients, crowd energy, and stage transitions.',
        badge: 'IG REEL',
        coverImage: '/editing/ig-reel-02.jpg',
        externalUrl: 'https://www.instagram.com/reel/DfCqHP4pVUH/?cnvx=dDYybHI4NXU5cGh1',
    },
    {
        index: '04',
        slug: 'tedx-cit-next',
        title: 'TEDxCIT — Next Cut',
        category: 'Club Media // TEDxCIT',
        year: '2026',
        role: 'TEDxCIT Media Team',
        spec: 'NEXT RELEASE',
        description:
            'Upcoming stage and speaker edit crafted for TEDxCIT.',
        badge: 'NEXT',
        coverImage: '/editing/tedx-next.webp',
    },
];
