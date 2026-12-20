"use client";

import { CRTLink } from "@/components/CRTLink";

import { type Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const indexLabel = String(index + 1).padStart(3, "0");
  const openUrl = project.liveUrl || project.sourceUrl || "/";
  const isExternal = Boolean(project.liveUrl || project.sourceUrl);

  return (
    <article className="project-card project-card-interactive pixel-border" data-index={indexLabel}>
      <div className="project-card-header">
        <span className="project-index mono caption">{indexLabel}</span>
        <span className="project-status mono caption">{project.status ?? "live"}</span>
      </div>

      {project.thumbnail && (
        <div className="project-card-image">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="image-pixelated"
            loading="lazy"
          />
        </div>
      )}

      <div className="project-card-content">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description caption">{project.shortDescription}</p>

        <div className="project-card-meta">
          {project.year && (
            <span className="meta-item mono caption">{project.year}</span>
          )}
          {project.category && (
            <span className="meta-item mono caption">{project.category}</span>
          )}
        </div>

        {project.technologies && project.technologies.length > 0 && (
          <div className="project-card-tech">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag mono caption">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="project-card-actions">
        <CRTLink
          href={openUrl}
          external={isExternal}
          className="btn btn--text btn-sm mono project-link"
          aria-label={`Open ${project.title}`}
        >
          OPEN PROJECT
        </CRTLink>
        {project.sourceUrl && (
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--text btn-sm mono project-link project-link-source"
            aria-label={`View source for ${project.title}`}
          >
            SOURCE CODE
          </a>
        )}
      </div>
    </article>
  );
}
