import { getFeaturedProjects, getPublishedBlogPosts } from "@/lib/content";
import HomeClient from "./home-client";

export const metadata = {
  title: "Devesh Gautam — Home",
  description: "Personal portfolio of Devesh Gautam. Retro CRT / Macintosh-inspired interface.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Devesh Gautam — Home",
    description: "Personal portfolio of Devesh Gautam.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Devesh Gautam — Home",
    description: "Personal portfolio of Devesh Gautam.",
  },
};

export default async function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const latestBlogs = getPublishedBlogPosts().slice(0, 3);

  return <HomeClient featuredProjects={featuredProjects} latestBlogs={latestBlogs} />;
}
