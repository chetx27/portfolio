import { site } from '@/content/site';

export function Manifesto() {
    return (
        <section id="manifesto" className="chapter manifesto">
            <p className="kicker">
                <span>04</span>
                <span>Manifesto</span>
            </p>
            <h2 style={{ marginTop: 28 }}>
                I build technically
                <br />
                ambitious systems.
            </h2>
            <h2>
                Then I make them <em>feel effortless.</em>
            </h2>
            <p className="lede">{site.aboutLead}</p>
        </section>
    );
}
