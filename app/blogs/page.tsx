import { getPublishedBlogPosts } from "@/lib/content";
import { BlogsClient } from "./blogs-client";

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

export default async function BlogsPage() {
  const posts = getPublishedBlogPosts();

  return <BlogsClient posts={posts} />;
}
