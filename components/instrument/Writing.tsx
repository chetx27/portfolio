import type { Post } from '@/lib/data/posts';

export function Writing({ posts }: { posts: Post[] }) {
    return (
        <section id="writing" className="chapter">
            <div className="kicker">
                <span className="kicker-box">07</span>
                <span>Writing</span>
            </div>
            <h2 className="display">Writing</h2>
            <div style={{ marginTop: 28 }}>
                {posts.map((post) => (
                    <a key={post.url} className="write-row" href={post.url} target="_blank" rel="noreferrer noopener">
                        <span className="mono">{post.date}</span>
                        <span>
                            <h3>{post.title}</h3>
                            <span className="quiet" style={{ display: 'block', marginTop: 8 }}>
                                {post.excerpt}
                            </span>
                        </span>
                        <span className="mono">{post.readTime}</span>
                    </a>
                ))}
            </div>
            <p style={{ marginTop: 20 }}>
                <a className="mono" href="https://medium.com/@chetx27" target="_blank" rel="noreferrer noopener">
                    All stories on Medium ↗
                </a>
            </p>
        </section>
    );
}
