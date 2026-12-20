import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getPublishedBlogPosts } from "@/lib/content";

export const metadata = {
  title: "Devesh Gautam — Blogs",
  description: "Document archive of notes, ideas and writing by Devesh Gautam.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Devesh Gautam — Blogs",
    description: "Document archive of notes, ideas and writing.",
    type: "website",
    url: "/blogs",
  },
  twitter: {
    card: "summary",
    title: "Devesh Gautam — Blogs",
    description: "Document archive of notes, ideas and writing.",
  },
};

export default function BlogsPage() {
  const posts = getPublishedBlogPosts();

  return (
    <main>
      <Header />
      <section className="blog-header">
        <h1>DOCUMENT ARCHIVE</h1>
        <p className="blog-sub">NOTES, IDEAS &amp; WRITING</p>
        <p className="blog-desc">
          A collection of things I have learned, built, questioned or explored.
        </p>
      </section>

      <section className="blog-archive">
        {posts.length > 0 ? (
          <ul className="grid-1">
            {posts.map((post) => (
              <li key={post.slug} className="blog-row divider-light">
                <span className="mono caption">{post.publishedAt}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                {post.tags && post.tags.length > 0 && (
                  <div className="mono caption">{post.tags.join("  ·  ")}</div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>No documents found yet. Writing will appear here.</p>
        )}
      </section>
      <Footer />
    </main>
  );
}
