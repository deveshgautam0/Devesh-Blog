import Link from "next/link";

import { getPublishedBlogPosts } from "@/lib/content";

export function BlogPreview() {
  const posts = getPublishedBlogPosts().slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="blog-preview-section section">
      <div className="section-header flex-between">
        <div>
          <h2 className="section-title">LATEST NOTES / FROM THE ARCHIVE</h2>
          <p className="archive-sub">Recent writing from the document archive.</p>
        </div>
        <Link href="/blogs" className="btn btn--text btn-sm mono">
          VIEW ALL BLOGS
        </Link>
      </div>
      <ul className="grid-1">
        {posts.map((post) => (
          <li key={post.slug} className="blog-row divider-light">
            <span className="mono caption">{post.publishedAt}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mono caption">{post.tags.join("  ·  ")}</div>
            )}
            <Link href={`/blogs#${post.slug}`} className="btn btn--text btn-sm mono">
              READ ARTICLE
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
