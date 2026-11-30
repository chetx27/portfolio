'use client';

import { LocalTime } from '@/components/instrument/LocalTime';

export function Footer() {
    const year = 2026;

    return (
        <footer className="ink-block">
            <div className="shell">
                <span className="hairline" />
                <div className="footer-row">
                    <p>© {year} Chethana G.</p>
                    <LocalTime className="mono" />
                    <a
                        className="text-btn end"
                        href="#top"
                        data-cursor="Back"
                        onClick={(event) => {
                            event.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        Back to top <span className="arrow">↑</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
