"use client";

import { siteConfig } from "@/lib/site-config";
import { DesktopIcon } from "./DesktopIcon";

type AppIcon =
  | { type: "projects" }
  | { type: "blogs" }
  | { type: "github" }
  | { type: "email" };

const FolderIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
    <path d="M3 7v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
    <path d="M3 7v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" />
    <path d="M20 21v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2" />
  </svg>
);

const DocumentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M10 13h2" />
    <path d="M10 17h2" />
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
    <path d="M9 1c-1.1 0-2 0.4-2.5 1.1L7 3c-0.2 0.2-0.3 0.5-0.3 0.8l0 2c0 0.3 0.1 0.6 0.3 0.8l1 1c0.2 0.2 0.5 0.3 0.8 0.3h1c0.3 0 0.6-0.1 0.8-0.3l1-1c0.2-0.2 0.3-0.5 0.3-0.8l0-2c0-0.3-0.1-0.6-0.3-0.8l-1-1C10.4 1.4 9.6 1 9 1z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
    <path d="M4 4h12c0.6 0 1 0.4 1 1v12c0 0.6-0.4 1-1 1H4c-0.6 0-1-0.4-1-1V5c0-0.6 0.4-1 1-1z" />
    <path d="M4 5L10 10l6-5" />
  </svg>
);

export function RetroComputer() {
  const githubUrl = siteConfig.social.github;
  const email = siteConfig.social.email;

  const icons: AppIcon[] = [
    { type: "projects" },
    { type: "blogs" },
  ];

  if (githubUrl) {
    icons.push({ type: "github" });
  }
  if (email) {
    icons.push({ type: "email" });
  }

  return (
    <section className="retro-computer-section">
      <div className="retro-computer">
        <div className="computer-frame pixel-frame">
          <div className="computer-bezel bezel inset-shadow">
            <div className="computer-screen screen-surface">
              <div className="computer-title-bar">
                <span className="title-bar-dot accent-dot" aria-hidden="true"></span>
                <span className="title-bar-text mono small-caps">PORTFOLIO</span>
                <span className="title-bar-clock mono small-caps" aria-hidden="true">12:00</span>
              </div>
              <div className="computer-menu-bar">
                <span className="menu-item">File</span>
                <span className="menu-item">Edit</span>
                <span className="menu-item">View</span>
                <span className="menu-item">Window</span>
              </div>
              <div className="computer-desktop">
                {icons.map((icon) => {
                  switch (icon.type) {
                    case "projects":
                      return (
                        <DesktopIcon
                          key="projects"
                          label="PROJECTS"
                          icon={<FolderIcon />}
                          href="/projects"
                          size="lg"
                        />
                      );
                    case "blogs":
                      return (
                        <DesktopIcon
                          key="blogs"
                          label="BLOGS"
                          icon={<DocumentIcon />}
                          href="/blogs"
                          size="lg"
                        />
                      );
                    case "github":
                      return (
                        <DesktopIcon
                          key="github"
                          label="GITHUB"
                          icon={<GithubIcon />}
                          href={githubUrl}
                          external
                          size="lg"
                        />
                      );
                    case "email":
                      return (
                        <DesktopIcon
                          key="email"
                          label="EMAIL"
                          icon={<EmailIcon />}
                          href={`mailto:${email}`}
                          external
                          size="lg"
                        />
                      );
                    default:
                      return null;
                  }
                })}
              </div>
              <div className="computer-status mono caption">
                SYSTEM READY
              </div>
            </div>
          </div>
        </div>
        <div className="computer-stand" />
      </div>
    </section>
  );
}
