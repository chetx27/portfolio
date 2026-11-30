export type CaseStudy = {
    problem?: string;
    approach?: string;
    built?: string[];
    architecture?: string[];
    challenge?: string;
};

export type Project = {
    index: string;
    title: string;
    slug: string;
    year: number;
    description: string;
    highlight?: string;
    role: string;
    stack: string[];
    github?: string;
    live?: string;
    thumbnail: string;
    image: string;
    featured: boolean;
    status?: string;
    caseStudy: CaseStudy;
};

const long = (file: string) => `/projects/long/${file}`;
const thumb = (file: string) => `/projects/thumbnail/${file}`;

export const PROJECTS: Project[] = [
    {
        index: '01',
        title: 'TheRootFood.com',
        slug: 'rootfood',
        year: 2026,
        description:
            'Enquiry-first storefront for a Bangalore farm. Shoppers build a basket and send it on WhatsApp. Nothing is charged on the site.',
        highlight: 'Full-stack and deployed. The basket goes out on WhatsApp.',
        role: 'Full stack. Storefront, basket, enquiry API, and the mobile shells.',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
        github: 'https://github.com/chetx27/therootfood',
        live: 'https://therootfood.com/',
        thumbnail: thumb('rootfood-landing.png'),
        image: long('rootfood-landing.png'),
        featured: true,
        caseStudy: {
            problem:
                'The farm and its bakery partner sell direct, but a payment checkout is the wrong fit. Orders need a person to confirm stock, delivery, and the final amount.',
            approach:
                'The site is an enquiry storefront. A basket becomes a pre-written WhatsApp message. Payment happens after, by UPI, bank transfer, or cash.',
            built: [
                'Basket for farm products and Nitara\'s Fine Bakes, each sent to its own WhatsApp number',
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
        index: '02',
        title: 'TrinetraAI',
        slug: 'trinetraai',
        year: 2024,
        description: "Hands-free desktop control for users who can't rely on keyboard and mouse.",
        highlight: 'Built a real-time gesture pipeline mapping webcam input to OS-level actions.',
        role: 'Solo engineer — computer vision, gesture mapping, desktop integration.',
        stack: ['Python', 'OpenCV', 'MediaPipe', 'Real-time Inference'],
        github: 'https://github.com/chetx27/TrinetraAI',
        thumbnail: thumb('trinetraai.png'),
        image: long('trinetraai.png'),
        featured: true,
        caseStudy: {
            problem:
                'Conventional desktop interfaces assume full keyboard and mouse access — leaving users with limited mobility dependent on expensive assistive hardware.',
            approach:
                'Turns a commodity webcam into an accessibility interface using real-time computer vision, not specialized hardware.',
            built: [
                'Webcam-based gesture recognition pipeline',
                'Gesture-to-action mapping for desktop control',
                'Real-time inference loop with OpenCV + MediaPipe',
            ],
            architecture: [
                'Python',
                'OpenCV',
                'MediaPipe hand tracking',
                'Real-time video processing',
                'Desktop automation hooks',
            ],
            challenge:
                'Low-latency gesture detection that remains reliable across varying lighting and camera angles.',
        },
    },
    {
        index: '03',
        title: 'tarang4all',
        slug: 'tarang4all',
        year: 2025,
        description: 'Live radio signal monitoring across Indian cities with AI pattern detection.',
        highlight: 'Built a signal ingestion + visualization pipeline with ML-assisted anomaly detection.',
        role: 'Full stack — signal processing, dashboard, AI pattern layer.',
        stack: ['Next.js', 'TypeScript', 'Signal Processing', 'AI'],
        github: 'https://github.com/chetx27/tarang4all',
        live: 'https://tarang4all.vercel.app',
        thumbnail: thumb('tarang4all.png'),
        image: long('tarang4all.png'),
        featured: true,
        caseStudy: {
            problem:
                'Radio signal patterns across cities are hard to monitor at scale — anomalies get missed until someone is already watching.',
            approach:
                'Combines live signal ingestion with AI-assisted pattern detection on real-world broadcast data.',
            built: [
                'Live signal monitoring dashboard',
                'Multi-city signal visualization',
                'AI layer for pattern and anomaly detection',
            ],
            architecture: [
                'Next.js',
                'TypeScript',
                'Signal processing pipeline',
                'Real-time data visualization',
                'ML pattern detection',
            ],
            challenge:
                'Processing and visualizing continuous signal streams while surfacing meaningful patterns without drowning in noise.',
        },
    },
];

export function getProject(slug: string): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
    const index = PROJECTS.findIndex((project) => project.slug === slug);
    return PROJECTS[(index + 1) % PROJECTS.length] ?? PROJECTS[0];
}

export function duoSrc(src: string, variant: 'a' | 'b' = 'a'): string {
    return src.replace(/\.(png|jpe?g)$/i, `-duo-${variant}.webp`);
}
