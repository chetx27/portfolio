'use client';

import { Awards } from '@/components/sections/Awards';
import { Chip } from '@/components/ui/Chip';
import { Scribble } from '@/components/ui/Scribble';
import { SplitReveal } from '@/components/ui/SplitReveal';
import { EXPERIENCE, primaryRole } from '@/lib/data/experience';
import { formatDuration } from '@/lib/duration';
import { useState } from 'react';

export function Experience() {
    const [open, setOpen] = useState<string | null>(null);

    return (
        <section id="my-experience" data-surface="paper" className="surface-paper section" aria-labelledby="exp-title">
            <div className="shell relative">
                <SplitReveal text="Experience" as="h2" className="display text-h2" />
                <p id="exp-title" className="sr-only">
                    Experience
                </p>
                <div className="relative mt-10 overflow-hidden">
                    <Awards />
                </div>
                <ul className="relative mt-8">
                    {EXPERIENCE.map((item) => {
                        const role = primaryRole(item);
                        const expanded = open === item.org;
                        const tags = [...new Set(item.roles.flatMap((entry) => entry.tags ?? []))];
                        return (
                            <li key={item.org} className="border-t border-paper-line">
                                <button
                                    type="button"
                                    aria-expanded={expanded}
                                    className="grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors duration-1 ease-out md:grid-cols-12 md:items-center hover:bg-ink-0 hover:text-paper-1"
                                    onClick={() => setOpen(expanded ? null : item.org)}
                                >
                                    <span className="flex items-center gap-4 md:col-span-6">
                                        <span className="pixel inline-flex h-11 w-11 items-center justify-center border border-current">
                                            {item.code}
                                        </span>
                                        <span className="display text-h3">{item.org}</span>
                                    </span>
                                    <span className="serif text-xl md:col-span-4">{role.title}</span>
                                    <span className="meta flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                                        {formatDuration(role.start, role.end)}
                                        <Scribble kind="x" className="hidden h-8 w-8 shrink-0 sm:block" trigger={expanded} />
                                    </span>
                                </button>
                                <div
                                    className="grid transition-[grid-template-rows] duration-2 ease-out"
                                    style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
                                >
                                    <div className="overflow-hidden">
                                        <div className="space-y-4 pb-6 pl-0 md:pl-16">
                                            {item.location ? <p className="meta text-on-paper-2">{item.location}</p> : null}
                                            {item.roles.map((entry) => (
                                                <div key={entry.title}>
                                                    <p className="meta text-on-paper-2">{formatDuration(entry.start, entry.end)}</p>
                                                    <p className="mt-1 font-medium">{entry.title}</p>
                                                    {entry.description ? <p className="mt-2 max-w-[68ch] text-on-paper-2">{entry.description}</p> : null}
                                                </div>
                                            ))}
                                            {tags.length ? (
                                                <ul className="flex flex-wrap gap-2">
                                                    {tags.map((tag) => (
                                                        <li key={tag}>
                                                            <Chip>{tag}</Chip>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
