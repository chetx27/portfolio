export type MemoryEntry = {
    index: string;
    slug: string;
    place: string;
    role: string;
    year: string;
    caption: string;
    note: string;
    image: string;
    objectPosition?: string;
};

export const memories: MemoryEntry[] = [
    {
        index: '01',
        slug: 'chiguru-fest',
        place: 'Chiguru 2026 // CIT',
        role: 'Digital Marketing Lead',
        year: '2026',
        caption: 'Chiguru Inter-Collegiate Fest — Main Stage',
        note: 'Led digital marketing, launch campaigns, and promotional reels for the inter-collegiate cultural fest.',
        image: '/memories/01-chiguru.webp',
        objectPosition: 'center 25%',
    },
    {
        index: '02',
        slug: 'ethmumbai-team',
        place: 'ETHMumbai',
        role: 'Web3 Hackathon Team',
        year: '2025',
        caption: 'ETHMumbai Conference & Hackathon',
        note: 'Building on-chain ideas and shipping a live prototype across an intense weekend with the team in Mumbai.',
        image: '/memories/02-ethmumbai-team.webp',
        objectPosition: 'center 20%',
    },
    {
        index: '03',
        slug: 'ethmumbai-floor',
        place: 'ETHMumbai // Build Floor',
        role: 'Builder & Developer',
        year: '2025',
        caption: 'Hackathon Build Table — Shipping Live',
        note: 'Deep in code on the hackathon floor — debugging contracts, wiring UIs, and racing the submission clock.',
        image: '/memories/03-ethmumbai-build.webp',
        objectPosition: 'center 30%',
    },
    {
        index: '04',
        slug: 'campus-sprint',
        place: 'Bengaluru // Build Sprint',
        role: 'Full-Stack Developer',
        year: '2025',
        caption: 'Engineering Lab & Prototype Sprint',
        note: 'Iterating on full-stack architectures, UI systems, and live product demos with teammates.',
        image: '/memories/04-campus-sprint.webp',
        objectPosition: 'center 25%',
    },
    {
        index: '05',
        slug: 'tedx-cit-team',
        place: 'TEDxCITBengaluru',
        role: 'Media Team',
        year: '2025',
        caption: 'TEDxCITBengaluru Organizers & Media',
        note: 'Behind the lens and in the edit suite — shaping speaker campaigns, stage visuals, and event storytelling.',
        image: '/memories/05-tedx-team.webp',
        objectPosition: 'center 42%',
    },
    {
        index: '06',
        slug: 'gdg-cit-team',
        place: 'GDG CIT',
        role: 'Media Content Lead',
        year: '2025',
        caption: 'Google Developer Groups — CIT Chapter',
        note: 'Directed visual media, community coverage, and event storytelling across campus developer sessions.',
        image: '/memories/06-gdg-team.webp',
        objectPosition: 'center 35%',
    },
    {
        index: '07',
        slug: 'organizing-core',
        place: 'Campus Tech & Media',
        role: 'Event & Content Lead',
        year: '2025',
        caption: 'Core Organizing & Media Crew',
        note: 'Collaborating across design, engineering, and marketing teams to bring student-led tech events to life.',
        image: '/memories/07-core-team.webp',
        objectPosition: 'center 28%',
    },
    {
        index: '08',
        slug: 'gdg-core-jersey',
        place: 'GDG CIT // Core',
        role: 'Media Content Lead',
        year: '2025',
        caption: 'GDG Core Team — Custom Jerseys',
        note: 'One of the proudest chapters — building a strong developer and creative community from the inside out.',
        image: '/memories/08-gdg-jersey.webp',
        objectPosition: 'center 32%',
    },
];
