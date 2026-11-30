export const EMAIL = 'chethana.workspace@gmail.com';
export const EMAIL_SUBJECT = "Let's collaborate on a project";
export const EMAIL_BODY = 'Hi Chethana, I am reaching out because...';

export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

export const SITE_URL = 'https://chethanaportfolio.vercel.app';

export const SOCIALS = [
    { label: 'LinkedIn', handle: '/in/chetx27', href: 'https://www.linkedin.com/in/chetx27/' },
    { label: 'Discord', handle: '@chetx27', href: 'https://discord.com/users/chetx27' },
    { label: 'Medium', handle: '@chetx27', href: 'https://medium.com/@chetx27' },
    { label: 'GitHub', handle: 'chetx27', href: 'https://github.com/chetx27' },
    {
        label: 'Spotify',
        handle: '@chetx27',
        href: 'https://open.spotify.com/user/olwfu6bl1rglx7q45fjf1b643?si=a30d15303f474047',
    },
] as const;

export const SPOTIFY_EMBED =
    'https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator&theme=0';

export const SAME_AS = [
    'https://github.com/chetx27',
    'https://www.linkedin.com/in/chetx27/',
    'https://medium.com/@chetx27',
];
