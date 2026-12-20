import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { getPublishedProjects } from "@/lib/content";

export const metadata = {
  title: "Devesh Gautam — Projects",
  description: "Selected work and project archive by Devesh Gautam.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Devesh Gautam — Projects",
    description: "Selected work and project archive.",
    type: "website",
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "Devesh Gautam — Projects",
    description: "Selected work and project archive.",
  },
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <main>
      <Header />
      <section className="projects-page">
        <div className="page-header section">
          <h1 className="page-title">PROJECT ARCHIVE</h1>
          <p className="page-sub">A collection of things I've built, explored and shipped.</p>
          <div className="page-meta">
            <span className="meta-item mono caption">DIRECTORY: /PROJECTS</span>
            <span className="meta-item mono caption">FILES: {projects.length}</span>
            <span className="meta-item mono caption">STATUS: ONLINE</span>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="project-grid grid-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="empty-state pixel-border">
            <h2 className="empty-title">EMPTY DIRECTORY</h2>
            <p className="empty-sub caption">No published projects found in the archive.</p>
            <p className="empty-hint caption">Add projects through the CMS or place content files in content/projects/.</p>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
