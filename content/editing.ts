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
    status: 'ACTIVE' | 'AWAITING REEL';
    videoUrl?: string;
    externalUrl?: string;
};

export const editingWork: EditingItem[] = [
    {
        index: '01',
        slug: 'tedx-cit-media',
        title: 'TEDxCITBengaluru Media',
        category: 'Stage & Event Visuals',
        year: '2025 — Present',
        role: 'Media Team — Filming, editing & stage storytelling',
        tools: ['Pacing & Cuts', 'Color Grade', 'Stage Reels', 'Social Edits'],
        spec: '24 FPS // EVENT CUT',
        description:
            'Producing visual content and media assets for TEDxCITBengaluru — filming, cutting, and shaping how speaker ideas land both on stage and online.',
        status: 'ACTIVE',
    },
    {
        index: '02',
        slug: 'motion-rhythm-cuts',
        title: 'Rhythm & Motion Edits',
        category: 'Short-Form / Velocity Cuts',
        year: '2026',
        role: 'Video Editor — Beat-synced cuts & kinetic typography',
        tools: ['Beat Sync', 'Speed Ramps', 'Sound Design', 'Transitions'],
        spec: 'SLOT 02 // READY FOR REEL',
        description:
            'Fast-paced edits built around audio transients, clean typography, and tight rhythmic transitions. Ready to mount your next edit link or MP4 reel.',
        status: 'AWAITING REEL',
    },
    {
        index: '03',
        slug: 'visual-story-grades',
        title: 'Visual Essays & Grades',
        category: 'Atmosphere & Color',
        year: '2026',
        role: 'Editor & Colorist — Narrative pacing & look development',
        tools: ['Color Grading', 'Narrative Cut', 'Audio Mix', '16:9 / 9:16'],
        spec: 'SLOT 03 // READY FOR REEL',
        description:
            'Slower, mood-driven cuts focused on framing, sound texture, and tonal consistency. Drop your reel URL or video file into content/editing.ts to play inline.',
        status: 'AWAITING REEL',
    },
];
