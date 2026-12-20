"use client";

import Link from "next/link";

import { siteConfig } from "@/lib/site-config";
import { Button } from "./Button";

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-status">
          <span className="status-led" aria-hidden="true"></span>
          <span className="mono small-caps">{siteConfig.statusText}</span>
        </div>
        <h1 className="hero-title">DEVESH GAUTAM</h1>
        <p className="hero-intro">I build things for the internet.</p>
        <p className="hero-support">Retro CRT interface. Projects. Blogs.</p>
        <div className="hero-actions">
          <Button variant="primary" size="lg" asChild href="/projects">
            VIEW PROJECTS
          </Button>
          <Button variant="secondary" size="lg" asChild href="/blogs">
            READ BLOGS
          </Button>
        </div>
      </div>
    </section>
  );
}
