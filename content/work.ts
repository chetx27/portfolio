export type CaseStudy = {
    problem?: string;
    approach?: string;
    built?: string[];
    architecture?: string[];
    challenge?: string;
};

export type WorkProject = {
    slug: string;
    order: number;
    index: string;
    title: string;
    year: number;
    tagline: string;
    summary: string;
    role: string;
    stack: string[];
    links: { github?: string; live?: string };
    cover: string;
    coverAlt: string;
    fit: 'contain' | 'cover';
    caseStudy: CaseStudy;
};

export const work: WorkProject[] = [
    {
        slug: 'rootfood',
        order: 1,
        index: '01',
        title: 'TheRootFood.com',
        year: 2026,
        tagline: 'Enquiry-first storefront for a Bangalore farm. Shoppers build a basket and send it on WhatsApp. Nothing is charged on the site.',
        summary: 'Full-stack and deployed. The basket goes out on WhatsApp.',
        role: 'Full stack. Storefront, basket, enquiry API, and the mobile shells.',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
        links: {
            github: 'https://github.com/chetx27/therootfood',
            live: 'https://therootfood.com/',
        },
        cover: '/projects/long/rootfood-laptop.png',
        coverAlt: 'TheRootFood.com landing page',
        fit: 'contain',
        caseStudy: {
            problem:
                'The farm and its bakery partner sell direct, but a payment checkout is the wrong fit. Orders need a person to confirm stock, delivery, and the final amount.',
            approach:
                'The site is an enquiry storefront. A basket becomes a pre-written WhatsApp message. Payment happens after, by UPI, bank transfer, or cash.',
            built: [
                "Basket for farm products and Nitara's Fine Bakes, each sent to its own WhatsApp number",
                'Farm prices shown in INR, USD, EUR, GBP, or AED. Bakery prices stay in rupees',
                'Rule-based chat assistant in the browser. No AI API',
                'Enquiry API that emails the farm, with rate limiting and a failed-email queue',
            ],
            architecture: [
                'Next.js 16, React 19, TypeScript',
                'Tailwind CSS',
                'Zod schemas shared by the forms and the API',
                'Resend for enquiry email',
                'Upstash Redis for rate limiting',
                'Capacitor shells for iOS and Android',
            ],
            challenge:
                'The catalog is TypeScript in the repo, not a database. A content change is a code change and a deploy, and the enquiry route still has to reject bots without dropping a real order.',
        },
    },
    {
        slug: 'trinetraai',
        order: 2,
        index: '02',
        title: 'TrinetraAI',
        year: 2024,
        tagline: "Hands-free desktop control for users who can't rely on keyboard and mouse.",
        summary: 'Built a real-time gesture pipeline mapping webcam input to OS-level actions.',
        role: 'Solo engineer. Computer vision, gesture mapping, desktop integration.',
        stack: ['Python', 'OpenCV', 'MediaPipe', 'Real-time inference'],
        links: { github: 'https://github.com/chetx27/TrinetraAI' },
        cover: '/projects/long/trinetraai.png',
        coverAlt: 'TrinetraAI gesture control',
        fit: 'cover',
        caseStudy: {
            problem:
                'Conventional desktop interfaces assume full keyboard and mouse access, leaving users with limited mobility dependent on expensive assistive hardware.',
            approach: 'Turns a commodity webcam into an accessibility interface using real-time computer vision, not specialized hardware.',
            built: [
                'Webcam-based gesture recognition pipeline',
                'Gesture-to-action mapping for desktop control',
                'Real-time inference loop with OpenCV and MediaPipe',
            ],
            architecture: ['Python', 'OpenCV', 'MediaPipe hand tracking', 'Real-time video processing', 'Desktop automation hooks'],
            challenge: 'Low-latency gesture detection that remains reliable across varying lighting and camera angles.',
        },
    },
    {
        slug: 'tarang4all',
        order: 3,
        index: '03',
        title: 'tarang4all',
        year: 2025,
        tagline: 'Live radio signal monitoring across Indian cities with AI pattern detection.',
        summary: 'Built a signal ingestion and visualization pipeline with ML-assisted anomaly detection.',
        role: 'Full stack. Signal processing, dashboard, AI pattern layer.',
        stack: ['Next.js', 'TypeScript', 'Signal processing', 'AI'],
        links: {
            github: 'https://github.com/chetx27/tarang4all',
            live: 'https://tarang4all.vercel.app',
        },
        cover: '/projects/long/tarang4all.png',
        coverAlt: 'tarang4all signal monitor',
        fit: 'cover',
        caseStudy: {
            problem: 'Radio signal patterns across cities are hard to monitor at scale. Anomalies get missed until someone is already watching.',
            approach: 'Combines live signal ingestion with AI-assisted pattern detection on real-world broadcast data.',
            built: ['Live signal monitoring dashboard', 'Multi-city signal visualization', 'AI layer for pattern and anomaly detection'],
            architecture: ['Next.js', 'TypeScript', 'Signal processing pipeline', 'Real-time data visualization', 'ML pattern detection'],
            challenge: 'Processing and visualizing continuous signal streams while surfacing meaningful patterns without drowning in noise.',
        },
    },
];

export function getWork(slug: string): WorkProject | undefined {
    return work.find((project) => project.slug === slug);
}

export function getNextWork(slug: string): WorkProject {
    const index = work.findIndex((project) => project.slug === slug);
    return work[(index + 1) % work.length] ?? work[0];
}
