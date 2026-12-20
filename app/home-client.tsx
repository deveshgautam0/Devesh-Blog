"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { RetroComputer } from "@/components/RetroComputer";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { BlogPreview } from "@/components/BlogPreview";
import { type Project, type BlogPost } from "@/lib/content";

type HomeClientProps = {
  featuredProjects: Project[];
  latestBlogs: BlogPost[];
};

export default function HomeClient({
  featuredProjects,
  latestBlogs,
}: HomeClientProps) {
  return (
    <main>
      <Header />
      <HeroSection />
      <RetroComputer />
      <FeaturedProjects projects={featuredProjects} />
      <BlogPreview posts={latestBlogs} />
      <Footer />
    </main>
  );
}
