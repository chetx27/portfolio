import { TraceCanvas } from '@/components/instrument/TraceCanvas';
import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="shell" style={{ minHeight: '100svh', paddingTop: 'calc(var(--header-h) + var(--space-8))' }}>
            <p className="mono">404</p>
            <h1 className="d1" style={{ marginTop: 'var(--space-4)' }}>
                Nothing at this address.
            </h1>
            <TraceCanvas />
            <Link className="text-btn" href="/" data-cursor="Back">
                Back to the index
            </Link>
        </section>
    );
}
