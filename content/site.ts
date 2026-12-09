export const SITE_URL = 'https://chethanaportfolio.vercel.app';

export const site = {
    name: 'Chethana G.',
    given: 'Chethana',
    initial: 'G.',
    role: 'Builder, developer and aspiring tech engineer',
    location: 'Bengaluru',
    country: 'India',
    coords: '12.97° N, 77.59° E',
    email: 'chethana.workspace@gmail.com',
    mailtoSubject: "Let's collaborate on a project",
    mailtoBody: 'Hi Chethana, I am reaching out because...',
    status: 'Open to opportunities',
    description: 'Builder & developer, aspiring tech engineer — merging clean code, systems, and visual craft.',
    aboutLead:
        'I am a builder, developer, and aspiring tech engineer based in Bengaluru, focused on AI & Machine Learning at Cambridge Institute of Technology (CIT) while crafting web systems and visual stories.',
    editingWorkUrl: 'https://www.instagram.com/reel/DIG1KnJzXNP/?evlk=MXMya3VrZHFsNTZiZw==' as string | null,
    resumeUrl: null as string | null,
    title: 'Chethana G — Builder, developer & aspiring tech engineer, Bengaluru',
    eyebrow: 'Portfolio 2026',
    disciplines: 'Builder / Developer / Aspiring Tech Engineer',
    contactLine: 'Freelance, collabs, or engineering & media roles. Tell me what you are building and let us make it sharp.',
    listeningLine: 'What I put on while building.',
    stackIntro: 'Where most of my time goes.',
    portrait: '/chethana.jpg',
    portraitAlt: 'Chethana G., Bengaluru',
    portraitCaption: 'Fig. 01 — Chethana G., Bengaluru',
    nav: [
        { label: 'Work', href: '/#work', index: '02' },
        { label: 'What I do', href: '/#practice', index: '03' },
        { label: 'Notebook', href: '/#notebook', index: '04' },
        { label: 'Experience', href: '/#experience', index: '05' },
        { label: 'About', href: '/#about', index: '06' },
        { label: 'Editing', href: '/#editing', index: '07' },
        { label: 'Writing', href: '/#writing', index: '08' },
        { label: 'Contact', href: '/#contact', index: '09' },
    ],
    socials: [
        { label: 'GitHub', handle: 'chetx27', url: 'https://github.com/chetx27' },
        { label: 'LinkedIn', handle: '/in/chetx27', url: 'https://www.linkedin.com/in/chetx27/' },
        { label: 'Discord', handle: '@chetx27', url: 'https://discord.com/users/chetx27' },
        { label: 'Medium', handle: '@chetx27', url: 'https://medium.com/@chetx27' },
        {
            label: 'Spotify',
            handle: '@chetx27',
            url: 'https://open.spotify.com/user/olwfu6bl1rglx7q45fjf1b643?si=a30d15303f474047',
        },
    ],
    spotifyEmbed: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator&theme=0',
    facts: [
        { label: 'Based in', value: 'Bengaluru, India' },
        { label: 'Role', value: 'Builder / Developer · Aspiring Tech Engineer' },
        { label: 'Currently', value: 'Samsung Innovation Campus Trainee' },
        { label: 'Status', value: 'Open to opportunities' },
    ],
    currently: [
        { org: 'Samsung Innovation Campus', role: 'Trainee' },
        { org: 'TEDxCITBengaluru', role: 'Media Team' },
        { org: 'GDG CIT', role: 'Media Content Lead' },
    ],
} as const;

export const MAILTO = `mailto:${site.email}?subject=${encodeURIComponent(site.mailtoSubject)}&body=${encodeURIComponent(site.mailtoBody)}`;

export const SAME_AS = site.socials.filter((item) => item.label !== 'Discord' && item.label !== 'Spotify').map((item) => item.url);
