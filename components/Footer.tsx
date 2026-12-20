"use client";

import { CRTLink } from "./CRTLink";

import { siteConfig } from "@/lib/site-config";
import { Button } from "./Button";
function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn--outline btn-sm mono"
      aria-label={label}
    >
      {icon}
    </a>
  )
}

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M9 1c-1.1 0-2 0.4-2.5 1.1L7 3c-0.2 0.2-0.3 0.5-0.3 0.8l0 2c0 0.3 0.1 0.6 0.3 0.8l1 1c0.2 0.2 0.5 0.3 0.8 0.3h1c0.3 0 0.6-0.1 0.8-0.3l1-1c0.2-0.2 0.3-0.5 0.3-0.8l0-2c0-0.3-0.1-0.6-0.3-0.8l-1-1C10.4 1.4 9.6 1 9 1zM2 3c0-0.3-0.1-0.6-0.3-0.8L1 1c-0.2-0.2-0.5-0.3-0.8-0.3H0c-0.3 0-0.6 0.1-0.8 0.3L0 3c-0.2 0.2-0.3 0.5-0.3 0.8l0 2c0 0.3 0.1 0.6 0.3 0.8l1 1c0.2 0.2 0.5 0.3 0.8 0.3h1c0.3 0 0.6-0.1 0.8-0.3l1-1c0.2-0.2 0.3-0.5 0.3-0.8l0-2z" />
    <path d="M4 7c0-0.3 0.1-0.6 0.3-0.8l1-1c0.2-0.2 0.5-0.3 0.8-0.3h1c0.3 0 0.6 0.1 0.8 0.3l1 1c0.2 0.2 0.3 0.5 0.3 0.8l0 2c0 0.3-0.1 0.6-0.3 0.8l-1 1c-0.2 0.2-0.5 0.3-0.8 0.3h-1c-0.3 0-0.6-0.1-0.8-0.3l-1-1c-0.2-0.2-0.3-0.5-0.3-0.8z" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();
  const showCopyrightStart =
    siteConfig.copyrightStartYear &&
    siteConfig.copyrightStartYear < currentYear
      ? `${siteConfig.copyrightStartYear}\u2013${currentYear}`
      : String(currentYear);

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <CRTLink
            href="/"
            className="nav-logo"
            aria-label="Devesh Gautam — Home"
          >
            [ DG ]
          </CRTLink>
          <div className="footer-brand-info">
            <span className="display-xs">{siteConfig.brandName}</span>
          </div>
        </div>

        <div className="footer-meta">
          <span className="mono caption">
            {siteConfig.footerTopLine}
          </span>
        </div>

        <div className="footer-social">
          {siteConfig.social.github && (
            <SocialLink
              href={siteConfig.social.github}
              label="GitHub"
              icon={<GitHubIcon />}
            />
          )}
          {siteConfig.social.linkedin && (
            <SocialLink
              href={siteConfig.social.linkedin}
              label="LinkedIn"
              icon={<span className="mono">in</span>}
            />
          )}
          {siteConfig.social.email && (
            <SocialLink
              href={`mailto:${siteConfig.social.email}`}
              label="Email"
              icon={<span className="mono">@</span>}
            />
          )}
        </div>

        <div className="footer-actions">
          <a
            href="#top"
            className="btn btn--text btn-sm mono"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "#top";
            }}
            aria-label="Back to top"
          >
            BACK TO TOP
          </a>
        </div>

        <div className="footer-status">
          <span className="status-led" aria-hidden="true"></span>
          <span className="mono caption">{siteConfig.statusText}</span>
        </div>

        <p className="footer-copyright mono caption">
          &copy; {showCopyrightStart} {siteConfig.brandName}
        </p>
      </div>
    </footer>
  );
}
