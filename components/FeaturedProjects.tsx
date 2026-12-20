import { CRTLink } from "@/components/CRTLink";

import { type Project } from "@/lib/content";

type FeaturedProjectsProps = {
  projects: Project[];
};

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section className="featured-section section">
      <div className="section-header flex-between">
        <div>
          <h2 className="section-title">SELECTED WORK / FEATURED PROJECTS</h2>
          <p className="archive-sub">A selection of things built, explored or shipped.</p>
        </div>
        <CRTLink href="/projects" className="btn btn--text btn-sm mono">
          VIEW ALL PROJECTS
        </CRTLink>
      </div>
      <div className="grid-2">
        {projects.map((project) => (
          <article key={project.slug} className="project-card pixel-border">
            {project.thumbnail && (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="image-pixelated"
                loading="lazy"
              />
            )}
            <div className="project-card-content">
              <h3>{project.title}</h3>
              <p className="caption">{project.shortDescription}</p>
              {project.year && (
                <span className="mono caption">{project.year}</span>
              )}
              {project.category && (
                <span className="mono caption">{project.category}</span>
              )}
              {project.technologies && project.technologies.length > 0 && (
                <div className="mono caption">
                  {project.technologies.join("  ·  ")}
                </div>
              )}
            </div>
            <div className="project-card-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--text btn-sm mono"
                >
                  LIVE DEMO
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--text btn-sm mono"
                >
                  SOURCE
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
