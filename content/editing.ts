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
        coverImage: '/memories/01-chiguru.webp',
        videoUrl: '/editing/chiguru-recap.mp4',
    },
    {
        index: '02',
        slug: 'ig-stage-reel-01',
        title: 'Event & Stage Visuals',
        category: 'Instagram Reel // Cut 01',
        year: '2025',
        role: 'Filming, Pacing & Color Grade',
        spec: 'INSTAGRAM REEL',
        description:
            'Tight beat-synced reel capturing speaker presence, crowd energy, and event atmosphere.',
        badge: 'IG REEL',
        coverImage: '/memories/06-gdg-team.webp',
        externalUrl: 'https://www.instagram.com/reel/DIG1KnJzXNP/?evlk=MXMya3VrZHFsNTZiZw==',
    },
    {
        index: '03',
        slug: 'ig-rhythm-reel-02',
        title: 'Rhythm & Velocity Cut',
        category: 'Instagram Reel // Cut 02',
        year: '2025',
        role: 'Editor & Sound Pacing',
        spec: 'INSTAGRAM REEL',
        description:
            'Fast-paced velocity cut engineered around audio transients and clean frame transitions.',
        badge: 'IG REEL',
        coverImage: '/memories/07-core-team.webp',
        externalUrl: 'https://www.instagram.com/reel/DfCqHP4pVUH/?cnvx=dDYybHI4NXU5cGh1',
    },
    {
        index: '04',
        slug: 'tedx-cit-next',
        title: 'TEDxCITBengaluru — Next Cut',
        category: 'Club Media // TEDxCIT',
        year: '2026',
        role: 'TEDxCITBengaluru Media Team',
        spec: 'NEXT RELEASE',
        description:
            'Upcoming stage and speaker edit crafted for TEDxCITBengaluru.',
        badge: 'NEXT',
        coverImage: '/memories/05-tedx-team.webp',
    },
];
