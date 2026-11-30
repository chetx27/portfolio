import { Listening } from '@/components/instrument/Listening';
import { Hairline, SectionHeader, TextButton } from '@/components/instrument/primitives';
import type { Post } from '@/lib/data/posts';

export function Writing({ posts }: { posts: Post[] }) {
    return (
        <section id="writing" className="section">
            <div className="shell">
                <SectionHeader index="04" label="Writing" title="Writing" />
                <div style={{ marginTop: 'var(--space-7)' }}>
                    <Hairline />
                    {posts.map((post) => (
                        <div key={post.url}>
                            <a className="write-row" href={post.url} target="_blank" rel="noreferrer noopener" data-cursor="Open">
                                <span className="write-date mono-xs">{post.date}</span>
                                <span className="write-main">
                                    <span className="d2 text-link">{post.title}</span>
                                    <span className="excerpt">{post.excerpt}</span>
                                </span>
                                <span className="write-side mono-xs">
                                    {post.tags.join(' / ')}
                                    <br />
                                    {post.readTime}
                                    <br />
                                    Medium ↗
                                </span>
                            </a>
                            <Hairline />
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: 'var(--space-5)' }}>
                    <TextButton href="https://medium.com/@chetx27" cursor="Open">
                        All stories on Medium
                    </TextButton>
                </div>
                <Listening />
            </div>
        </section>
    );
}
