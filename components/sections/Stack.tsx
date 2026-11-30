import { Chip } from '@/components/ui/Chip';

const GROUPS = [
    { title: 'AI / ML', items: ['Python', 'OpenCV', 'PyTorch', 'Computer Vision', 'Signal Processing'] },
    { title: 'Systems / Backend', items: ['Node.js', 'MongoDB', 'Firebase'] },
    { title: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
    { title: 'Tools / Infra', items: ['Git', 'GitHub', 'Figma'] },
];

export function Stack() {
    return (
        <div className="shell relative mt-16 grid gap-4 md:grid-cols-2">
            {GROUPS.map((group) => (
                <article key={group.title} className="rounded-card border border-paper-line p-5">
                    <h3 className="display text-h3">{group.title}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                            <li key={item}>
                                <Chip>{item}</Chip>
                            </li>
                        ))}
                    </ul>
                </article>
            ))}
        </div>
    );
}
