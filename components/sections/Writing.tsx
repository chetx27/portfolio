import type { Post } from '@/lib/data/posts';

export function Writing({ posts }: { posts: Post[] }) {
    return (
        <section id="blog" data-surface="ink" className="surface-ink section" aria-labelledby="writing-title">
            <span id="writing" className="sr-only">
                Writing
            </span>
            <div className="shell relative">
                <h2 id="writing-title" className="display text-h2 text-text-1">
                    Writing.
                </h2>
                <ul className="mt-10 divide-y divide-line border-y border-line">
                    {posts.slice(0, 4).map((post) => (
                        <li key={post.url}>
                            <a
                                href={post.url}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline"
                            >
                                <p className="meta text-text-3 md:col-span-3">{post.date}</p>
                                <div className="md:col-span-9">
                                    <h3 className="text-2xl leading-snug text-text-1 group-hover:text-acid">{post.title}</h3>
                                    <p className="mt-3 max-w-[62ch] text-text-2">{post.excerpt}</p>
                                    <p className="meta mt-4 text-text-3">
                                        {post.tags.join(' / ')}
                                        {post.readTime ? ` / ${post.readTime}` : ''}
                                    </p>
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
                <a
                    href="https://medium.com/@chetx27"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="meta mt-8 inline-flex min-h-11 items-center text-acid"
                >
                    View all on Medium
                </a>
            </div>
        </section>
    );
}
