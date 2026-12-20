import { CRTLink } from "@/components/CRTLink";

import { type BlogPost } from "@/lib/content";

type BlogPreviewProps = {
  posts: BlogPost[];
};

export function BlogPreview({ posts }: BlogPreviewProps) {
  const featuredPosts = posts.slice(0, 3);

  if (featuredPosts.length === 0) return null;

  const openArticle = (slug: string) => {
    window.location.hash = slug;
  };

  return (
    <section className="blog-preview-section section">
      <div className="section-header flex-between">
        <div>
          <h2 className="section-title">LATEST NOTES / FROM THE ARCHIVE</h2>
          <p className="archive-sub">Recent writing from the document archive.</p>
        </div>
        <CRTLink href="/blogs" className="btn btn--text btn-sm mono">
          VIEW ALL BLOGS
        </CRTLink>
      </div>
      <ul className="grid-1">
        {featuredPosts.map((post) => (
          <li key={post.slug} className="blog-row divider-light">
            <span className="mono caption">{post.publishedAt}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mono caption">{post.tags.join("  ·  ")}</div>
            )}
            <button
              className="btn btn--text btn-sm mono"
              onClick={() => openArticle(post.slug)}
              aria-label={`Read ${post.title}`}
            >
              READ ARTICLE
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
