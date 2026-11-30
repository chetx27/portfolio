import fallback from '@/lib/data/contributions.fallback.json';

export type ContributionCell = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

type RawCell = { date?: string; count?: number; level?: number };

function asLevel(value: number): ContributionCell['level'] {
    if (value <= 0) return 0;
    if (value === 1) return 1;
    if (value === 2) return 2;
    if (value === 3) return 3;
    return 4;
}

function fromFallback(): ContributionCell[] {
    const start = new Date(`${fallback.start}T00:00:00Z`);
    return fallback.levels.split('').map((digit, index) => {
        const date = new Date(start);
        date.setUTCDate(start.getUTCDate() + index);
        return {
            date: date.toISOString().slice(0, 10),
            count: 0,
            level: asLevel(Number(digit) || 0),
        };
    });
}

function normalize(raw: RawCell[]): ContributionCell[] {
    return raw
        .filter((cell) => typeof cell.date === 'string')
        .map((cell) => ({
            date: cell.date as string,
            count: cell.count ?? 0,
            level: asLevel(cell.level ?? 0),
        }));
}

export async function getContributions(): Promise<ContributionCell[]> {
    try {
        const response = await fetch('https://github-contributions-api.jogruber.de/v4/chetx27', {
            next: { revalidate: 3600 },
        });
        if (!response.ok) return fromFallback();
        const data = (await response.json()) as { contributions?: RawCell[] | Record<string, RawCell[]> };
        const list = Array.isArray(data.contributions)
            ? data.contributions
            : Object.values(data.contributions ?? {}).flat();
        const cells = normalize(list);
        return cells.length ? cells : fromFallback();
    } catch {
        return fromFallback();
    }
}

export async function getRepoCount(): Promise<number> {
    try {
        const response = await fetch('https://api.github.com/users/chetx27', {
            next: { revalidate: 3600 },
            headers: { 'User-Agent': 'chethana-portfolio' },
        });
        if (!response.ok) return 48;
        const data = (await response.json()) as { public_repos?: number };
        return typeof data.public_repos === 'number' ? data.public_repos : 48;
    } catch {
        return 48;
    }
}
