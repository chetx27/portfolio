export type EditingItem = {
    index: string;
    slug: string;
    title: string;
    category: string;
    year: string;
    role: string;
    tools: string[];
    spec: string;
    description: string;
    status: 'LIVE REEL' | 'AWAITING REEL';
    videoUrl?: string;
    externalUrl?: string;
};

export const editingWork: EditingItem[] = [
    {
        index: '01',
        slug: 'stage-event-reel-01',
        title: 'Event & Stage Visuals — Cut 01',
        category: 'Instagram Reel // Stage & Media',
        year: '2025',
        role: 'Editor & Visual Storyteller — Filming, pacing & stage cuts',
        tools: ['Pacing & Cuts', 'Color Grade', 'Stage Reels', 'Sound Sync'],
        spec: 'REEL 01 // IG CUT',
        description:
            'High-energy visual reel combining tight beat cuts, framing, and stage momentum for live event storytelling.',
        status: 'LIVE REEL',
        externalUrl: 'https://www.instagram.com/reel/DIG1KnJzXNP/?evlk=MXMya3VrZHFsNTZiZw==',
    },
    {
        index: '02',
        slug: 'rhythm-motion-reel-02',
        title: 'Rhythm & Motion Edit — Cut 02',
        category: 'Instagram Reel // Velocity Cut',
        year: '2025',
        role: 'Video Editor — Beat-synced transitions & kinetic pacing',
        tools: ['Beat Sync', 'Speed Ramps', 'Transitions', 'Audio Mix'],
        spec: 'REEL 02 // VELOCITY CUT',
        description:
            'Fast-paced social reel engineered around audio transients, crisp visual rhythm, and clean transition flow.',
        status: 'LIVE REEL',
        externalUrl: 'https://www.instagram.com/reel/DfCqHP4pVUH/?cnvx=dDYybHI4NXU5cGh1',
    },
    {
        index: '03',
        slug: 'more-reels-slot',
        title: 'GDG, TEDx & Fest Cuts — More Soon',
        category: 'Upcoming Drops // Campaign & Event Reels',
        year: '2026',
        role: 'Media Content Lead & Digital Marketing Lead',
        tools: ['GDG CIT', 'TEDxCITBengaluru', 'Fest Campaigns', '16:9 / 9:16'],
        spec: 'SLOT 03 // READY FOR NEXT LINKS',
        description:
            'Reserved slot for upcoming GDG, TEDx, and inter-collegiate fest campaign edits as additional reel links are added.',
        status: 'AWAITING REEL',
    },
];
