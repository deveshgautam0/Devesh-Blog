import fs from "node:fs";
import path from "node:path";

export type Project = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  thumbnail?: string;
  technologies?: string[];
  year?: number;
  category?: string;
  status?: "live" | "in-progress" | "archived";
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
  displayOrder?: number;
  published?: boolean;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  readingTime?: string;
  category?: string;
  tags?: string[];
  content: string;
  featured?: boolean;
  published?: boolean;
};

type Frontmatter = Record<string, unknown>;

/**
 * Minimal YAML frontmatter parser for the types used in this project.
 * Handles: strings, numbers, booleans, and simple lists.
 */
function parseFrontmatter(raw: string): { frontmatter: Frontmatter; body: string } {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = raw.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, body: raw };
  }

  const yamlBlock = match[1];
  const body = match[2];
  const frontmatter: Frontmatter = {};

  for (const line of yamlBlock.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    // List item
    if (trimmed.startsWith("- ")) {
      const lastKey = Object.keys(frontmatter).pop();
      if (lastKey && Array.isArray(frontmatter[lastKey])) {
        frontmatter[lastKey].push(trimmed.slice(2).trim());
      }
      continue;
    }

    const colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    const value = trimmed.slice(colonIndex + 1).trim();

    if (value === "true") {
      frontmatter[key] = true;
    } else if (value === "false") {
      frontmatter[key] = false;
    } else if (/^\d+$/.test(value)) {
      frontmatter[key] = parseInt(value, 10);
    } else if (value.startsWith("[") && value.endsWith("]")) {
      // Inline list: [a, b, c]
      frontmatter[key] = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean);
    } else if (value.startsWith('"') && value.endsWith('"')) {
      frontmatter[key] = value.slice(1, -1);
    } else {
      frontmatter[key] = value;
    }
  }

  return { frontmatter, body: body.trim() };
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function listFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => path.join(dir, f));
}

function readMdxFile<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { frontmatter, body } = parseFrontmatter(raw);
  return { ...frontmatter, content: body } as T;
}

export function getProjects(): Project[] {
  const files = listFiles(path.join(CONTENT_ROOT, "projects"));
  const projects = files.map((f) => readMdxFile<Project>(f));
  return projects
    .filter((p) => p.published !== false)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

export function getPublishedProjects(): Project[] {
  return getProjects().filter((p) => p.published !== false);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured === true);
}

export function getBlogPosts(): BlogPost[] {
  const files = listFiles(path.join(CONTENT_ROOT, "blogs"));
  const posts = files.map((f) => readMdxFile<BlogPost>(f));
  return posts
    .filter((p) => p.published !== false)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export function getPublishedBlogPosts(): BlogPost[] {
  return getBlogPosts().filter((p) => p.published !== false);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return getBlogPosts().filter((p) => p.featured === true);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
