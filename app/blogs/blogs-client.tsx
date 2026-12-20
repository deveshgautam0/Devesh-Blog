"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogReader } from "@/components/BlogReader";
import { type BlogPost } from "@/lib/content";
import { useRouter, usePathname } from "next/navigation";

type BlogsClientProps = {
  posts: BlogPost[];
};

export function BlogsClient({ posts }: BlogsClientProps) {
  const router = useRouter();
  const pathname = usePathname();

  const openArticle = (slug: string) => {
    router.push(`${pathname}#${slug}`);
  };

  const activeSlug =
    typeof window !== "undefined"
      ? window.location.hash.replace(/^#/, "")
      : null;

  const activePost = posts.find((p) => p.slug === activeSlug) || null;

  return (
    <main>
      <Header />
      <section className="blog-header">
        <h1 className="blog-page-title">DOCUMENT ARCHIVE</h1>
        <p className="blog-sub">Notes, ideas, experiments and things worth remembering.</p>
        <div className="page-meta">
          <span className="meta-item mono caption">DIRECTORY: /BLOGS</span>
          <span className="meta-item mono caption">DOCUMENTS: {posts.length}</span>
        </div>
      </section>

      <section className="blog-archive">
        {posts.length > 0 ? (
          <ul className="blog-list grid-1">
            {posts.map((post) => (
              <li key={post.slug} className="blog-row divider-light">
                <button
                  className="blog-row-link"
                  onClick={() => openArticle(post.slug)}
                  aria-label={`Read ${post.title}`}
                >
                  <span className="mono caption">{post.publishedAt}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  {post.tags && post.tags.length > 0 && (
                    <div className="mono caption">{post.tags.join("  ·  ")}</div>
                  )}
                  <span className="mono caption reader-arrow">&#9654;</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state pixel-border">
            <h2 className="empty-title">NO DOCUMENTS FOUND</h2>
            <p className="empty-sub caption">The document archive is empty.</p>
            <p className="empty-hint caption">Writing will appear here as it is added through the CMS.</p>
          </div>
        )}
      </section>

      {activePost && <BlogReader post={activePost} onClose={() => router.push(pathname)} />}

      <Footer />
    </main>
  );
}
