const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parts(iso: string): [number, number, number] {
    const [y, m, d] = iso.split('-').map(Number);
    return [y ?? 1970, m ?? 1, d ?? 1];
}

export function formatMonth(iso: string): string {
    const [y, m] = parts(iso);
    return `${MONTHS[m - 1] ?? 'Jan'} ${y}`;
}

export function formatDuration(start: string, end: string | null, now = new Date()): string {
    const [sy, sm, sd] = parts(start);
    const startDate = new Date(sy, sm - 1, sd);
    const endDate = end
        ? (() => {
              const [ey, em, ed] = parts(end);
              return new Date(ey, em - 1, ed);
          })()
        : now;

    let months =
        (endDate.getFullYear() - startDate.getFullYear()) * 12 +
        (endDate.getMonth() - startDate.getMonth());
    if (endDate.getDate() < startDate.getDate()) months -= 1;
    if (months < 0) months = 0;

    const years = Math.floor(months / 12);
    const rem = months % 12;
    const bits: string[] = [];
    if (years) bits.push(`${years} yr${years === 1 ? '' : 's'}`);
    if (rem) bits.push(`${rem} mo${rem === 1 ? '' : 's'}`);
    if (!bits.length) bits.push('0 mos');

    return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Present'} · ${bits.join(' ')}`;
}
