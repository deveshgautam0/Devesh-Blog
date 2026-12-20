import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { RetroComputer } from "@/components/RetroComputer";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { BlogPreview } from "@/components/BlogPreview";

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

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <RetroComputer />
      <FeaturedProjects />
      <BlogPreview />
      <Footer />
    </main>
  );
}
