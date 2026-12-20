"use client";

import { usePathname } from "next/navigation";

import { siteConfig } from "@/lib/site-config";
import { CRTLink } from "./CRTLink";

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <header className="site-nav" role="banner">
      <div className="nav-inner">
        <div className="nav-left">
          <CRTLink
            href="/"
            className="nav-logo"
            aria-label="Devesh Gautam — Home"
          >
            [ DG ]
          </CRTLink>
          <nav aria-label="Main navigation">
            <ul className="nav-links" role="list">
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <CRTLink
                      href={link.href}
                      className={`nav-link${active ? " nav-link--active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </CRTLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className="nav-status" aria-label="System status">
          <span className="status-led" aria-hidden="true"></span>
          <span className="mono small-caps">{siteConfig.statusText}</span>
        </div>
      </div>
    </header>
  );
}
