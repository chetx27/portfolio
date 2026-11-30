import { AWARDS } from '@/lib/data/awards';
import { PixelIcon } from '@/components/ui/PixelIcon';

export function Awards() {
    if (!AWARDS.length) return null;

    return (
        <div className="bg-ink-0 px-6 py-8 text-text-1 md:px-10">
            <ul className="grid gap-3 md:grid-cols-3">
                {AWARDS.map((award) => (
                    <li key={award.title} className="border border-line px-4 py-4">
                        <PixelIcon name="star" className="h-4 w-4 text-acid" />
                        <p className="meta mt-3 text-text-1">{award.title}</p>
                        <p className="meta mt-2 text-text-2">{award.detail}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
