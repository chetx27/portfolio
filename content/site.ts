export const SITE_URL = 'https://chethanaportfolio.vercel.app';

export const site = {
    name: 'Chethana G.',
    given: 'Chethana',
    initial: 'G.',
    role: 'AI and full-stack engineer',
    location: 'Bengaluru',
    country: 'India',
    coords: '12.97° N, 77.59° E',
    email: 'chethana.workspace@gmail.com',
    mailtoSubject: "Let's collaborate on a project",
    mailtoBody: 'Hi Chethana, I am reaching out because...',
    status: 'Open to opportunities',
    description:
        'Full stack developer merging code and design. Builds beautiful, functional solutions that solve real problems.',
    title: 'Chethana G — AI, computer vision and full-stack engineer, Bengaluru',
    eyebrow: 'Portfolio 2026',
    disciplines: 'AI systems / Full stack / Web3',
    statement:
        'I engineer intelligent systems — computer vision, signal pipelines, geospatial models — and ship them through interfaces that feel good to use.',
    statementEmphasis: 'feel good',
    aboutLead: 'I build technically ambitious systems — then make them feel effortless to use.',
    contactLine: 'Full stack developer merging code and design.',
    listeningLine: 'What I put on while building.',
    stackIntro: 'Where most of my time goes.',
    portrait: '/chethana.jpg',
    portraitAlt: 'Chethana G., Bengaluru',
    portraitCaption: 'Fig. 01 — Chethana G., Bengaluru',
    nav: [
        { label: 'Work', href: '/#work', index: '01' },
        { label: 'About', href: '/#about', index: '02' },
        { label: 'Experience', href: '/#experience', index: '03' },
        { label: 'Writing', href: '/#writing', index: '04' },
        { label: 'Contact', href: '/#contact', index: '05' },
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
        { label: 'Focus', value: 'Computer vision, signal pipelines, geospatial AI, full-stack' },
        { label: 'Currently', value: 'McKinsey.org Forward; Girls Who Yap Fellow' },
        { label: 'Status', value: 'Open to opportunities' },
    ],
    stack: [
        { group: 'AI / ML', items: ['Python', 'OpenCV', 'PyTorch', 'Computer vision', 'Signal processing'] },
        { group: 'Systems / Backend', items: ['Node.js', 'MongoDB', 'Firebase'] },
        { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
        { group: 'Tools', items: ['Git', 'GitHub', 'Figma'] },
    ],
    currently: [
        { org: 'McKinsey.org', role: 'Forward Graduate' },
        { org: 'Girls Who Yap', role: 'Fellow 2026' },
        { org: 'TEDxCITBengaluru', role: 'Media team' },
    ],
} as const;

export const MAILTO = `mailto:${site.email}?subject=${encodeURIComponent(site.mailtoSubject)}&body=${encodeURIComponent(site.mailtoBody)}`;

export const SAME_AS = site.socials.filter((item) => item.label !== 'Discord' && item.label !== 'Spotify').map((item) => item.url);
