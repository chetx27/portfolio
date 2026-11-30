import { FALLBACK_POSTS, type Post } from '@/lib/data/posts';

function decode(value: string): string {
    return value
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&apos;/g, "'");
}

function tag(block: string, name: string): string {
    const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
    return match ? decode(match[1].trim()) : '';
}

function strip(html: string): string {
    return decode(html)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function formatDate(raw: string): string {
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return raw;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export async function getMediumPosts(): Promise<Post[]> {
    try {
        const response = await fetch('https://medium.com/feed/@chetx27', {
            next: { revalidate: 3600 },
            headers: { 'User-Agent': 'chethana-portfolio' },
        });
        if (!response.ok) return FALLBACK_POSTS;
        const xml = await response.text();
        const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 4);
        if (!items.length) return FALLBACK_POSTS;

        const posts = items.map((item) => {
            const block = item[1];
            const content = tag(block, 'content:encoded') || tag(block, 'description');
            const text = strip(content);
            const words = text.split(' ').filter(Boolean).length;
            const minutes = Math.max(1, Math.round(words / 200));
            const image = content.match(/<img[^>]+src="([^"]+)"/i)?.[1];
            const categories = [...block.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)].map((match) =>
                decode(match[1].trim()),
            );
            return {
                title: tag(block, 'title'),
                url: tag(block, 'link'),
                date: formatDate(tag(block, 'pubDate')),
                readTime: `${minutes} min`,
                tags: categories.slice(0, 3),
                excerpt: text.slice(0, 180),
                image,
            } satisfies Post;
        });

        return posts.filter((post) => post.title && post.url).length ? posts : FALLBACK_POSTS;
    } catch {
        return FALLBACK_POSTS;
    }
}
