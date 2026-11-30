'use client';

import type { ContributionCell } from '@/lib/github';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function columns(cells: ContributionCell[]): ContributionCell[][] {
    const weeks: ContributionCell[][] = [];
    for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
    return weeks.slice(-53);
}

const ALPHA = [1, 0.25, 0.5, 0.75, 1];

export function CommitLog({ cells }: { cells: ContributionCell[] }) {
    const reduced = useReducedMotion();
    const weeks = columns(cells);

    return (
        <div className="shell relative mt-16">
            <p className="meta mb-4 text-text-2">Commits, PRs, late-night pushes / @chetx27</p>
            <div className="flex gap-[3px] overflow-x-auto" role="img" aria-label="GitHub contribution graph">
                {weeks.map((week, column) => (
                    <div
                        key={week[0]?.date ?? column}
                        className={reduced ? 'flex flex-col gap-[3px]' : 'cell-in flex flex-col gap-[3px]'}
                        style={reduced ? undefined : { animationDelay: `${column * 18}ms` }}
                    >
                        {week.map((cell) => (
                            <span
                                key={cell.date}
                                title={`${cell.date}: ${cell.count}`}
                                className="block h-2.5 w-2.5"
                                style={{
                                    background: cell.level === 0 ? 'var(--ink-3)' : 'var(--acid)',
                                    opacity: ALPHA[cell.level],
                                }}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
