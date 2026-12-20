/**
 * Site configuration for deveshgautam.com
 *
 * Social links use clearly identifiable placeholders when real URLs
 * are not available. Replace with actual values before launch.
 */

export const siteConfig = {
  name: "deveshgautam.com",
  title: "Devesh Gautam",
  url: "https://deveshgautam.com",
  description:
    "Personal portfolio of Devesh Gautam — retro CRT / Macintosh-inspired interface with Projects and Blogs.",
  author: "Devesh Gautam",

  // Navigation
  navLinks: [
    { href: "/", label: "HOME" },
    { href: "/projects", label: "PROJECTS" },
    { href: "/blogs", label: "BLOGS" },
  ],

  // Social / contact links — placeholders until real URLs exist
  social: {
    github: "https://github.com/deveshgautam0", // placeholder — replace with real profile
    linkedin: undefined, // placeholder — add real URL or leave undefined
    email: undefined, // placeholder — add real email or leave undefined
  },

  // Status indicator
  statusText: "SYSTEM ONLINE",

  // Footer
  brandName: "DEVESH GAUTAM",
  footerTopLine: "END OF DIRECTORY",

  // Copyright starts from this year
  copyrightStartYear: 2026,
} as const;

export type SocialLink = keyof typeof siteConfig.social;
