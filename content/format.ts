const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export function formatMonth(iso: string): string {
    const [year, month] = iso.split('-');
    const label = MONTHS[Number(month) - 1];
    if (!label || !year) return iso;
    return `${label} ${year}`;
}

export function formatRange(start: string, end: string | null): string {
    return `${formatMonth(start)} — ${end ? formatMonth(end) : 'PRESENT'}`;
}
