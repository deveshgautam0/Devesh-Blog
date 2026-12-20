# DEVESH GAUTAM --- WEBSITE DESIGN & ENGINEERING SPECIFICATION

## Retro CRT / Macintosh-inspired personal portfolio

**Domain:** deveshgautam.com\
**Hosting:** Cloudflare\
**Source control / deployment:** Existing GitHub connection\
**Primary routes:** `/` (Projects) and `/blogs` (Blogs)\
**Document purpose:** Implementation-ready brief for an AI coding agent

------------------------------------------------------------------------

# 0. Mission and non-negotiable outcome

Build a distinctive, fast, responsive personal portfolio for Devesh
Gautam. The site should feel like opening a beautifully preserved
late-1980s / 1990s Macintosh computer, with the atmosphere of a dark
monochrome CRT terminal and the pixel-art visual language of Overmind
Lab.

The website is deliberately small: **two primary pages only**.

1.  **Projects** --- the root route `/`. This is the portfolio's home
    page and the default landing experience.
2.  **Blogs** --- `/blogs`. This is the writing archive and reading
    experience.

Do not add conventional pages for About, Contact, Services, Resume, or
individual project detail routes. Put concise personal context, social
links, contact links and project descriptions inside the two existing
pages or their in-page overlays. Project cards may link to external live
demos, repositories or case studies. Blog entries may open in an in-page
reading overlay or expandable reader so the site remains a two-route
experience.

The signature interaction is mandatory: **when a user activates an
internal navigation link, the current page should power down like an old
CRT television, collapse to a bright horizontal line, disappear, and
then the destination should power on.** This is the defining
interaction, not a minor decorative flourish.

The result must look intentionally art-directed, not like a generic
portfolio template with a scanline overlay added at the end. Use
restrained pixel details, strong typography, clear hierarchy, carefully
composed whitespace, dithered imagery, and a consistent
simulated-computer metaphor.

## Success criteria

-   At first glance, the visitor understands this is Devesh's portfolio.
-   The Projects and Blogs destinations are obvious and easy to reach.
-   The site feels like an old computer interface without sacrificing
    readability or usability.
-   The CRT transition is memorable, smooth, short, and reliable.
-   Dithered artwork and pixel icons look crisp rather than blurry.
-   Mobile is designed deliberately, not merely squeezed down from
    desktop.
-   Content remains accessible, searchable, indexable and usable with
    keyboard navigation.
-   Cloudflare + GitHub deployment continues to work with the
    repository's existing configuration.
-   No invented project content, blog posts, credentials, dates, metrics
    or social accounts. Use existing repository content where available
    and clearly marked placeholders otherwise.

------------------------------------------------------------------------

# 1. Creative direction

## 1.1 Design concept: "A computer that contains my work"

Imagine a personal computer from the early 1990s. It has a dark outer
environment, a glowing monochrome screen, a chunky pixelated frame and a
simple desktop interface. The desktop contains two important
destinations:

-   A folder or application labelled `PROJECTS`.
-   A document/archive labelled `BLOGS`.

The user should feel as though they are navigating a small personal
computer rather than browsing a typical marketing website.

The computer metaphor should organize the interface, not obscure it. A
visitor must never have to guess how to find projects or articles.

## 1.2 Mood and personality

Keywords: - Nostalgic - Minimal - Curious - Technical - Handmade -
Slightly mysterious - Quietly confident - Monochrome - Tactile - Precise

Avoid: - Neon cyberpunk gradients - Purple/blue SaaS gradients -
Glassmorphism - Excessively rounded cards - Generic dashboard UI -
Excessive glitch effects - Constantly moving backgrounds - Large numbers
of decorative badges - Fake terminal typing for every paragraph - Retro
gimmicks that slow down reading

The site should feel like a carefully designed artifact, not a theme
demo.

## 1.3 Reference interpretation

Use the supplied Overmind Lab screenshots and source as visual
inspiration, not as code to copy.

Reference characteristics to adapt: - Near-black page background. -
White / warm-white type. - Restrained orange accent. - Pixelated
typography and icons. - Dithered grayscale scenery. - CRT scanline
overlay. - Vignette around the screen. - Fixed pixel-edged navigation. -
Large, dramatic centered display typography. - Pixelated borders and
image frames. - Simulated vintage computer screen as a key visual. -
Short boot / reveal animations.

The provided source identifies a Next.js implementation and font
families including Mondwest, Neuebit, GeistPixelSquare and Pixelify
Sans. It also includes a full-screen CRT treatment with scanline,
vignette, glow and flicker variables. Recreate the design principles
using the repository's existing stack rather than copying their
implementation or proprietary assets.

## 1.4 Two visual layers

**Layer A --- the computer / physical object** - Dark outer canvas. -
Monitor bezel or window frame. - Pixelated corners. - Thin inset
borders. - Small status lights. - Subtle texture and noise. - The
feeling of a device that is switched on.

**Layer B --- the screen / content** - Warm white or grayscale screen
surface. - Pixel icons. - Classic desktop menu bar. - Folder/document
metaphors. - Project and article content. - Small labels and
timestamps. - Delicate scanlines and dither.

Use both layers selectively. The Projects page can be the main desktop /
computer environment. The Blogs page can look like a document archive
opened inside the same machine.

------------------------------------------------------------------------

# 2. Information architecture and routes

## 2.1 Route map

  Route      Page name   Purpose
  ---------- ----------- ---------------------------------------
  `/`        Projects    Main landing page and project archive
  `/blogs`   Blogs       Blog index and in-page article reader

These are the only required internal routes.

## 2.2 Global navigation

A persistent top navigation bar should appear on both pages.

Desktop: - Left: small pixel logo / `DG` mark. - Middle or left-aligned:
`PROJECTS` and `BLOGS`. - Right: compact status indicator such as
`SYSTEM ONLINE` and an optional external contact/social icon. - Current
page has a clear active state. - Navigation is fixed or sticky, with a
dark translucent/opaque background and pixel border.

Suggested visual text:

`[ DG ]    PROJECTS    BLOGS                         ● SYSTEM ONLINE`

The logo returns to `/`. The Projects link points to `/`. The Blogs link
points to `/blogs`.

Do not add more top-level navigation destinations. External links such
as GitHub, LinkedIn or email may appear in the footer or contact strip
if their real URLs exist in the repository.

Mobile: - Keep the logo visible. - Use a compact menu trigger or a
two-item tab bar. - The two destinations must remain visible or require
only one obvious tap. - Avoid an oversized hamburger menu for only two
routes. - Keep the same CRT page transition when changing routes.

## 2.3 Content model

Use structured content data rather than hardcoding every project or
article into JSX.

Suggested project object:

``` ts
type Project = {
  id: string;
  title: string;
  shortDescription: string;
  longDescription?: string;
  year?: string;
  category?: string;
  technologies?: string[];
  status?: "live" | "in-progress" | "archived";
  coverImage?: string;
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
};
```

Suggested blog object:

``` ts
type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt?: string;
  readingTime?: string;
  category?: string;
  tags?: string[];
  content: string;
  featured?: boolean;
};
```

Keep the data in the repository's existing content system if one exists.
Otherwise use local TypeScript/JSON/MDX content. Do not introduce a CMS
or database for this small portfolio unless one is already configured.

Use real existing content where available. If the repository has no
project or article content yet, add clearly labelled sample placeholders
such as `PROJECT TITLE`, `Short project description`, and
`ARTICLE TITLE` that are easy to replace. Never fabricate
accomplishments.

------------------------------------------------------------------------

# 3. Global visual design system

## 3.1 Color palette

Use a near-monochrome palette with a single warm accent. Suggested
values are implementation starting points; tune against the screenshots
and actual display.

  Token                Value       Usage
  -------------------- ----------- -------------------------------------------
  `--bg`               `#080808`   Main page background
  `--bg-soft`          `#111110`   Secondary dark surfaces
  `--surface`          `#1D1B19`   Navigation / outer panel
  `--surface-raised`   `#292724`   Hovered panel / raised controls
  `--screen`           `#E7E5DF`   Macintosh-style content screen
  `--screen-white`     `#F5F4EF`   Main screen highlight
  `--ink`              `#111111`   Text on light screen
  `--text`             `#F3F1EC`   Text on dark background
  `--text-muted`       `#AAA7A0`   Secondary text
  `--line`             `#45423E`   Dark borders
  `--line-light`       `#C3C0B8`   Screen dividers
  `--accent`           `#ED670F`   Primary action / status / tiny highlights
  `--accent-dark`      `#A94A12`   Pressed accent state
  `--phosphor`         `#F0EDE4`   CRT glow

Accent discipline: - Orange is a highlight, not a background color for
large sections. - Reserve it for primary CTA, active nav marker, status
LED, tiny icon detail and selected metadata. - Most of the interface
remains grayscale. - Do not introduce extra accent colors unless content
itself requires them.

## 3.2 Typography

Use three distinct typographic roles.

**Display / expressive headings** - Preferred: Mondwest or a similarly
characterful retro serif / bitmap-adjacent display face. - Alternative:
a restrained pixel serif or a readable retro display font. - Use for
hero title and major page titles. - Do not use a highly pixelated font
for long text.

**Interface / body** - Preferred: GeistPixelSquare if available and
legible at the target size. - Alternative: Geist Sans, IBM Plex Sans, or
a clean system sans. - Use for body copy, project descriptions, blog
excerpts and controls. - Keep body text comfortably readable.

**Metadata / labels / code** - Use a monospace family such as Geist
Mono, IBM Plex Mono or a system monospace. - Use for timestamps, project
IDs, category labels, status indicators, tags and small uppercase
captions.

Font loading rules: - First inspect the repository for existing fonts
and local assets. - Prefer self-hosted font files when licensing
permits. - Do not hotlink font files from Overmind or another reference
website. - If a chosen font cannot be legally or reliably included, use
a close substitute. - Define fonts with CSS variables: `--font-display`,
`--font-body`, `--font-mono`.

Suggested type scale:

  Role                               Desktop                        Mobile
  --------------- -------------------------- -----------------------------
  Hero title        clamp(3.5rem, 8vw, 7rem)   clamp(2.6rem, 13vw, 4.2rem)
  Page title                    3.5rem--5rem                2.6rem--3.4rem
  Section title                 2rem--2.8rem                1.7rem--2.2rem
  Card title                 1.35rem--1.6rem                1.2rem--1.4rem
  Body                         1rem--1.15rem                          1rem
  Metadata                    0.7rem--0.8rem              0.68rem--0.75rem

Use uppercase for short labels, not whole paragraphs. Keep headings
expressive but not excessively letter-spaced. Body copy should have a
line-height around 1.5--1.7.

## 3.3 Pixel geometry

-   Prefer square corners or tiny 2--4px radii.
-   Use stepped / pixel corners on major frames and buttons.
-   Use 1px rules for dividers.
-   Use 2px--4px borders for monitor/window frames.
-   Use crisp shadows and inset highlights rather than soft modern card
    shadows.
-   Use `image-rendering: pixelated` for actual pixel art and
    deliberately low-resolution assets.
-   Do not apply `image-rendering: pixelated` to normal photographs,
    screenshots or text.

Create reusable utilities/components for pixel borders rather than
hand-writing different border treatments on every element.

A stepped border can be implemented with a small repeated pixel pattern,
CSS masks, pseudo-elements or a dedicated border asset. It must degrade
gracefully if masks are unsupported.

## 3.4 Texture and dithering

Dither is a defining part of the art direction.

Use: - Ordered Bayer dithering for gradients and grayscale images. -
1-bit or 4-level grayscale artwork. - Pixel-art clouds, stars, plants,
silhouettes or abstract technical scenery. - Subtle monochrome noise. -
Occasional checkerboard / halftone patterns in image frames. - Dithered
image backgrounds behind selected content.

Do not: - Put heavy dither over every text area. - Make body text hard
to read. - Use random noisy textures as a substitute for designed
artwork. - Dither small UI icons so aggressively that their shapes
become unclear.

Image treatment: 1. Use source images with sufficient resolution. 2.
Convert / preprocess selected decorative images into grayscale. 3. Apply
a controlled dithering process offline or at build time where possible.
4. Keep the original image available for retina/mobile variants if
required. 5. Use `image-rendering: pixelated` only when the resulting
asset is intentionally low resolution. 6. Add a subtle dark overlay only
if it improves contrast.

Preferred decorative image subjects: - Monochrome night sky. - Pixel
stars. - Mountain / forest silhouettes. - Vintage computer hardware. -
Clouds and abstract landscapes. - Dithered portraits or
self-representational artwork if supplied. - Tiny pixel objects that
reinforce the computer desktop metaphor.

Do not download and reuse Overmind's private artwork or logo. Create
original artwork or use assets already owned by the site owner.

## 3.5 CRT overlay

Create one reusable, fixed, pointer-events-none CRT overlay that sits
above the page content but below navigation and transition UI.

Layers: 1. Fine horizontal scanlines. 2. Very subtle screen noise. 3.
Soft vignette around viewport edges. 4. Optional phosphor glow on
selected bright text. 5. Extremely subtle flicker or brightness
modulation.

Suggested CSS direction:

``` css
.crt-overlay {
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
  opacity: 0.35;
}

.crt-scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0 2px,
    rgba(0, 0, 0, 0.12) 2px 3px
  );
}

.crt-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 55%,
    rgba(0, 0, 0, 0.32) 100%
  );
}
```

Use a subtle effect. The overlay should not noticeably reduce contrast
or cause text to shimmer. Keep it static or very slowly animated. Never
use a strong rapid flicker.

------------------------------------------------------------------------

# 4. Page 1 --- Projects (`/`)

## 4.1 Page objective

This is the main landing page. It should immediately introduce Devesh
and present the work.

The first screen should feel like a computer has just booted into a
desktop / portfolio environment.

## 4.2 Hero composition

Desktop composition: - Fixed top nav. - Large breathing space beneath
nav. - A centered or slightly left-weighted display heading. - One
concise sentence that describes Devesh's interests / work. - A small
availability or system status line if accurate. - A large Macintosh /
CRT-style window below or behind the hero copy. - Dithered atmospheric
background, primarily monochrome. - A clear visual cue that the project
archive is below.

Suggested content structure (copy is illustrative; replace with the
owner's real preferred positioning):

``` text
DEVESH GAUTAM

I build things for the internet.
[Replace with a concise, accurate personal statement.]

SYSTEM STATUS: ONLINE
LOCATION: [Optional, only if desired]

[ OPEN PROJECTS ]    [ READ BLOGS ]
```

Do not assume a job title, employer, degree, location, or specialty. Use
facts supplied by the owner or already present in the repository.

Hero hierarchy: 1. Name / identity. 2. Short positioning statement. 3.
Two obvious actions: `VIEW PROJECTS` and `READ BLOGS`. 4. Computer /
desktop visual.

The primary action should scroll to the project list or focus it. The
Blogs action should navigate to `/blogs` using the CRT transition.

## 4.3 Desktop / Macintosh visual

Create a large central panel inspired by the second supplied screenshot.

Outer structure: - Outer dark bezel with stepped pixel border. - Inner
dark inset frame. - Thin light edge. - Screen surface in warm off-white
/ grayscale. - Small title bar at the top. - Tiny circular orange/black
mark on the left. - Menu labels such as `FILE`, `EDIT`, `VIEW`, `WINDOW`
may be decorative only; do not imply nonfunctional controls. - Small
digital clock or status on the right only if implemented meaningfully. -
Desktop background can use subtle grayscale dithered landscape art.

Inside the desktop: - A compact icon grid with clear labels. - At
minimum, a `PROJECTS` folder and a `BLOGS` document. - Optional small
icons for `GITHUB`, `EMAIL`, `ABOUT` only if they link to real
destinations or in-page content. Do not create more pages. - Icons
should be pixel art, black on warm-white screen. - Use consistent icon
size and label spacing. - Each icon should be keyboard accessible if
clickable. - Clicking `PROJECTS` scrolls to project archive. - Clicking
`BLOGS` performs the CRT transition to `/blogs`.

If the large desktop window becomes too cramped on mobile, simplify it
to a compact screen panel with two large icon buttons. Preserve the
metaphor; do not force a desktop grid onto a narrow phone.

## 4.4 Project archive

Place the project archive below the hero, with a strong section title
and small uppercase overline.

Suggested section heading:

`SELECTED WORK / PROJECT ARCHIVE`

Optional supporting copy: one short line explaining that this is a
selection of things built, explored or shipped.

Project presentation: - Desktop: 2-column grid or a carefully composed
featured project plus secondary grid. - Tablet: 2 columns where space
permits. - Mobile: 1 column. - Use thin dividers and strong spacing. -
Avoid large rounded SaaS cards. - Each project can feel like a file /
folder / program entry.

Project card structure: - Project index such as `001`. - Project
title. - Small category / year metadata if real. - One or two sentence
description. - Technology tags in compact monospace. - Optional dithered
cover / screenshot. - Links: `OPEN PROJECT`, `SOURCE CODE`, or
`LIVE DEMO`, only when real URLs exist.

Card interaction: - Hover: subtle brightness increase, 1--2px pixel
offset, or small accent marker. - Focus: visible high-contrast
outline. - Active: slight pressed / inset effect. - Avoid scaling cards
dramatically. - If a project has a detail view, use a dialog/drawer on
the same `/` route rather than a new route.

Featured project: - Allow one featured item to occupy a wider area. -
Its screenshot can be larger. - Keep the title and description visible
without hover. - Do not hide essential content behind hover.

## 4.5 Footer

Keep the footer compact and consistent with the machine metaphor.

Suggested content: - `END OF DIRECTORY` -
`© [current year] DEVESH GAUTAM` - Real GitHub / LinkedIn / email links,
if provided. - `BACK TO TOP` control. - Small status mark.

No giant newsletter signup or unnecessary footer sitemap.

------------------------------------------------------------------------

# 5. Page 2 --- Blogs (`/blogs`)

## 5.1 Page objective

The Blogs page should feel like opening a document archive on the same
vintage computer.

It must share: - Global nav. - CRT overlay. - Colors. - Typography. -
Pixel border language. - Transition behavior. - Footer style.

But it should prioritize reading comfort over decorative complexity.

## 5.2 Page header

Suggested visual:

``` text
DOCUMENT ARCHIVE
NOTES, IDEAS & WRITING

A collection of things I've learned, built, questioned or explored.
```

Replace the copy with the owner's preferred tone. Keep the headline
large and the supporting line concise.

A small metadata row may show the number of published posts and the most
recent date, but only if generated from real content.

## 5.3 Blog list

Use a simple, readable archive rather than a complex magazine layout.

Each row: - Date or year (if available). - Article title. - Short
excerpt. - Category / tags (optional). - Reading time (optional, only if
calculated). - Small pixel arrow or document icon.

Layout: - A narrow metadata column on desktop. - Main title and excerpt
in the wider column. - Thin horizontal divider between entries. - On
mobile, stack metadata above title. - Clear hover and focus states.

Sorting: - Newest first if reliable publication dates exist. - Otherwise
preserve the order in the content data.

Empty state: - If no posts exist yet, show a designed empty archive, not
a blank page. - Example: `NO DOCUMENTS FOUND` plus a small note that
writing will appear here. - Do not publish fake articles.

## 5.4 Article reading experience

To preserve the two-route constraint, open an article in one of these
same-route patterns: - Preferred: a dedicated reading panel / modal /
drawer with a URL hash such as `/blogs#article-slug`. - Alternative: an
expandable inline reader below the selected list item.

The reading experience should: - Have a clear close/back-to-archive
control. - Preserve browser back behavior if the hash changes. - Be
keyboard accessible. - Keep a comfortable text column (roughly
650--760px max). - Use a calm warm-white screen surface or dark reading
surface, whichever best matches the visual system. - Use a readable body
font, not the pixel display font. - Use generous paragraph spacing. -
Style headings, links, code blocks, blockquotes and images
consistently. - Include a small title/date/reading-time header where
real. - Offer `BACK TO ARCHIVE`.

Do not make long-form text difficult to read by putting heavy scanlines
or dither behind it. Reduce CRT treatment inside the article body.

------------------------------------------------------------------------

# 6. Signature CRT television transition --- highest priority

## 6.1 Intended effect

Every internal page navigation should feel like switching off an old
television and turning it back on.

The sequence:

1.  User activates `BLOGS` or `PROJECTS`.
2.  Current content remains visible briefly.
3.  Screen brightness rises slightly or flashes very subtly.
4.  The full viewport image collapses vertically toward its center.
5.  A thin horizontal glowing line remains.
6.  The line contracts to a bright point and disappears.
7.  The screen is briefly black.
8.  The destination route loads while hidden behind the transition
    layer.
9.  The destination expands from a bright horizontal line into a full
    screen.
10. A short CRT flicker / brightness settle reveals the destination.

The effect should feel like a real display power cycle, not a generic
fade or slide.

## 6.2 Timing

Target total transition: approximately 650--950ms.

Suggested phases:

  ------------------------------------------------------------------------
  Phase                                     Duration Visual
  --------------------- ---------------------------- ---------------------
  Press feedback                            50--80ms Button depresses

  Power-down flash                         60--100ms Very subtle
                                                     brightness pulse

  Vertical collapse                       180--240ms Screen scales to a
                                                     thin horizontal line

  Line contraction                         80--120ms Horizontal line
                                                     shrinks toward center

  Black interval /                         80--140ms Black screen
  route change                                       

  Power-on expansion                      180--240ms Bright line expands
                                                     vertically

  Settle                                   80--120ms Brief flicker, then
                                                     normal image
  ------------------------------------------------------------------------

These phases can overlap slightly. Avoid making navigation feel slow.
Aim for around 750ms total on a normal device.

## 6.3 Implementation architecture

Implement a single reusable `CRTTransitionProvider` or equivalent global
transition controller.

Responsibilities: - Track transition state. - Intercept only eligible
internal navigation. - Ignore external links, downloads, mailto links
and hash-only in-page jumps. - Prevent double-triggering from repeated
clicks. - Render a fixed transition overlay above the page. - Trigger
the route change at the correct point in the animation. - Reveal the new
route after it is mounted. - Respect reduced-motion preferences. -
Provide a safe fallback if navigation fails.

Suggested states:

``` ts
type TransitionState =
  | "idle"
  | "powering-off"
  | "screen-line"
  | "black"
  | "powering-on"
  | "settling";
```

Use the routing library already installed in the repository. Do not
replace the router solely to add this effect.

For a Next.js App Router project, a client-side transition controller
can coordinate with `useRouter`, `usePathname`, and a shared overlay.
For another framework, use its existing navigation lifecycle.

## 6.4 CSS animation model

Use a fixed overlay containing a screen-shaped element.

Illustrative CSS:

``` css
.crt-transition {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
  background: #000;
  opacity: 0;
}

.crt-transition__screen {
  position: absolute;
  inset: 0;
  transform-origin: center center;
  background: var(--screen);
}

.crt-transition.is-closing .crt-transition__screen {
  animation: crt-power-off 360ms ease-in forwards;
}

.crt-transition.is-opening .crt-transition__screen {
  animation: crt-power-on 360ms ease-out forwards;
}

@keyframes crt-power-off {
  0%   { transform: scaleY(1); filter: brightness(1); }
  55%  { transform: scaleY(0.012); filter: brightness(1.8); }
  78%  { transform: scaleY(0.012) scaleX(0.72); filter: brightness(2.2); }
  100% { transform: scaleY(0); opacity: 0; }
}

@keyframes crt-power-on {
  0%   { transform: scaleY(0); opacity: 1; filter: brightness(2); }
  25%  { transform: scaleY(0.012); opacity: 1; }
  100% { transform: scaleY(1); opacity: 1; filter: brightness(1); }
}
```

This is a starting model, not a requirement to use these exact
keyframes. The line must be visually centered and crisp. Add a separate
pseudo-element or child element for the bright phosphor line so it
remains visible when the screen surface collapses.

Important: `scaleY()` alone may distort content while collapsing. That
is acceptable for a very short transition, but an even better
implementation can use `clip-path`, a screen mask or a dedicated
horizontal line element. Keep the code understandable and robust.

## 6.5 Transition sequence pseudocode

``` ts
async function navigateWithCRT(destination: string) {
  if (transitionInProgress) return;

  transitionInProgress = true;
  setTransitionState("powering-off");

  await waitForAnimation("power-off");

  setTransitionState("black");
  router.push(destination);

  await waitForDestinationReady(destination);

  setTransitionState("powering-on");
  await waitForAnimation("power-on");

  setTransitionState("settling");
  await wait(80);

  setTransitionState("idle");
  transitionInProgress = false;
}
```

Use actual animation events or a well-managed timing utility. Avoid
brittle arbitrary timeouts where possible. Ensure cleanup if a component
unmounts.

## 6.6 Navigation edge cases

-   Clicking the currently active route should not trigger a full
    transition.
-   Rapid repeated clicks should not queue multiple route changes.
-   External links should work normally.
-   Browser back/forward should still work. If possible, animate those
    transitions too, but never break history navigation.
-   Directly loading `/blogs` must work without first visiting `/`.
-   Refreshing either route must work.
-   If JavaScript is disabled or the transition fails, normal navigation
    must still work.
-   Do not leave the screen black if a route error occurs.
-   Use a fallback that removes the overlay after a short maximum
    duration.
-   In reduced-motion mode, use a short crossfade or no transition
    rather than the full collapse effect.

## 6.7 Button press effect

All buttons should feel physical: - On hover, brighten or reveal a pixel
border. - On active/press, translate down by 1--2px. - Swap inset/outset
shadow direction. - Keep the label stable; avoid layout shift. - On
keyboard focus, show a visible outline.

Do not run the full CRT power cycle for every small action. Reserve it
for internal route navigation and optionally major project-reader
open/close actions.

------------------------------------------------------------------------

# 7. Interaction details and micro-motion

## 7.1 Navigation

-   Active link: small orange pixel marker, underline or inset
    highlight.
-   Hover: text brightens and pixel border becomes more visible.
-   Press: physical button depression.
-   Route change: full CRT transition.
-   Use `aria-current="page"` for the active route.

## 7.2 Desktop icons

-   Hover: icon shifts up by 1px or gains a tiny outline.
-   Focus: dotted/high-contrast outline.
-   Click: quick pressed state.
-   Internal destination: CRT transition.
-   External destination: normal new-tab behavior when appropriate.

## 7.3 Project cards

-   Hover: subtle border highlight and slight brightness.
-   Optional tiny pixel arrow appears.
-   Keep content visible without hover.
-   Do not animate every image independently.

## 7.4 Blog rows

-   Hover: title brightens, arrow shifts by a few pixels.
-   Focus: clear outline.
-   Open reader: short in-page reveal, not the full page power cycle
    unless it changes route.

## 7.5 Ambient effects

-   Optional slow star twinkle or dithered background drift.
-   Optional tiny status LED pulse.
-   Optional subtle phosphor glow.
-   Avoid infinite rapid blinking, aggressive glitch, fast flashing or
    constantly moving scanlines.

------------------------------------------------------------------------

# 8. Responsive behavior

## 8.1 Desktop (approximately 1024px and above)

-   Full fixed navigation.
-   Large display title.
-   Wide central CRT / desktop frame.
-   2-column project grid.
-   Comfortable page width around 1100--1300px.
-   Large negative space around hero.
-   Full transition animation.

## 8.2 Tablet (approximately 700--1023px)

-   Slightly reduced hero scale.
-   Keep nav compact.
-   Computer frame remains, but simplify interior icon spacing.
-   Project grid may remain 2 columns if cards are readable.
-   Reduce decorative background density.
-   Keep CRT transition.

## 8.3 Mobile (below approximately 700px)

Mobile must feel intentionally designed.

-   Use compact top bar with clear Projects / Blogs controls.
-   Do not require horizontal scrolling.
-   Reduce hero title size using `clamp`.
-   Make the desktop metaphor a compact screen panel rather than a
    literal oversized computer bezel.
-   Use 1-column project list.
-   Keep icons large enough to tap (minimum target around 44px).
-   Reduce scanline opacity and remove unnecessary animated textures.
-   Keep body text at 16px or above.
-   Avoid fixed-height sections that clip content.
-   Ensure the transition line spans the viewport and stays centered.
-   Use `100dvh` with a fallback where appropriate.
-   Respect mobile safe areas.

------------------------------------------------------------------------

# 9. Accessibility and motion safety

Retro visuals must not compromise accessibility.

Requirements: - Semantic landmarks: `header`, `nav`, `main`, `section`,
`footer`. - Correct heading order. - All clickable icons have accessible
names. - Decorative images have empty alt text. - Informative project
screenshots have useful alt text. - Keyboard navigation works
throughout. - Focus indicators are visible against both dark and light
surfaces. - Contrast is sufficient for body text and controls. - No
essential content is communicated by color alone. - CRT overlay uses
`pointer-events: none`. - Respect `prefers-reduced-motion: reduce`. -
Avoid rapid flashing and intense flicker. - Do not autoplay sound. - If
a sound toggle is ever added, it must default to off and be clearly
controllable.

For reduced motion: - Disable flicker and background drift. - Replace
screen collapse with a simple 100--150ms opacity transition or instant
navigation. - Do not delay navigation.

------------------------------------------------------------------------

# 10. Performance and asset strategy

## 10.1 Performance priorities

-   Fast first paint.
-   Avoid large animation libraries for a small site.
-   Use CSS for simple visual effects.
-   Lazy-load below-the-fold project images.
-   Use responsive image sizes.
-   Avoid shipping large uncompressed background images.
-   Avoid continuous canvas/WebGL unless there is a compelling reason.
-   Keep the CRT overlay lightweight.
-   Avoid layout shift from late-loading fonts and images.
-   Preload only the primary display font if it is actually used above
    the fold.

## 10.2 Asset directory suggestion

Adapt to the existing repository structure rather than forcing a
reorganization.

``` text
public/
  fonts/
    display-font.woff2
    pixel-font.woff2
    mono-font.woff2
  images/
    dither/
      hero-landscape.webp
      texture-noise.png
    projects/
      project-one.webp
      project-two.webp
  icons/
    folder-pixel.svg
    document-pixel.svg
    github-pixel.svg
    external-link-pixel.svg
    logo-dg.svg
```

Use local, licensed assets. Prefer SVG for simple crisp icons and
WebP/AVIF for imagery. Keep decorative textures small and tileable.

## 10.3 Dither asset workflow

If source images are not already dithered: - Generate a grayscale
version. - Apply ordered dithering or a controlled halftone. - Reduce
the palette to a small number of tones. - Export at an intentional
resolution. - Inspect on both high-density and standard-density
screens. - Do not use CSS filters as the only dithering technique if the
result needs authentic pixel patterns.

If implementing a CSS dither texture, use a subtle tiled pattern with
low opacity. Avoid expensive per-frame image processing.

------------------------------------------------------------------------

# 11. Technical implementation and repository safety

## 11.1 First task for the coding agent: inspect before editing

Before writing code: 1. Inspect the repository structure. 2. Identify
framework, framework version, package manager and build command. 3.
Identify current routes and routing strategy. 4. Inspect existing CSS /
Tailwind configuration. 5. Inspect existing fonts and image assets. 6.
Inspect `package.json` and lockfile. 7. Inspect Cloudflare deployment
configuration and GitHub workflow. 8. Identify any existing analytics,
SEO or metadata configuration. 9. Identify whether the root route
already contains useful content.

Do not assume the stack solely from the reference site's Next.js source.
The reference uses Next.js, but the owner's repository is authoritative.

## 11.2 Preserve the deployment

The domain and GitHub-to-Cloudflare connection are already configured.

Therefore: - Do not change DNS. - Do not change nameservers. - Do not
remove the existing Cloudflare project. - Do not recreate the GitHub
repository. - Do not change deployment settings without a concrete
technical reason. - Do not add secrets to source control. - Preserve the
current build output and deployment adapter unless the existing setup is
demonstrably broken. - Test the production build locally before
pushing. - Confirm direct navigation and refresh work on both `/` and
`/blogs`.

If the repository already uses Next.js, retain it. If it uses another
working framework, retain that framework.

## 11.3 Suggested component architecture

Use the project's existing conventions. A possible conceptual
architecture:

``` text
App
├── SiteShell
│   ├── SiteNavigation
│   ├── CRTOverlay
│   ├── CRTTransitionLayer
│   └── SiteFooter
│
├── ProjectsPage (/)
│   ├── Hero
│   ├── RetroComputerWindow
│   │   ├── ComputerTitleBar
│   │   ├── DesktopIcon
│   │   └── DesktopIcon
│   └── ProjectArchive
│       └── ProjectCard
│
└── BlogsPage (/blogs)
    ├── BlogHeader
    ├── BlogArchive
    │   └── BlogRow
    └── BlogReader
```

Keep the transition controller global so it does not unmount between
routes.

## 11.4 CSS organization

Use tokens and component-level styles. Suggested logical groups:

``` text
tokens
reset / base
typography
layout
pixel borders
CRT effects
buttons
navigation
computer window
project archive
blog archive
blog reader
responsive rules
reduced motion
```

Avoid one giant stylesheet and avoid scattering magic values across
components.

------------------------------------------------------------------------

# 12. SEO, metadata and content quality

The site should remain a real portfolio, not just a visual experiment.

Set: - Page title for Projects. - Page title for Blogs. - Unique meta
descriptions. - Canonical URLs. - Open Graph title / description /
image. - Twitter card metadata. - Favicon based on the site's own
mark. - Sitemap and robots configuration as appropriate to the
framework. - Semantic article markup for blog content. - Descriptive
link text.

Suggested title formats: - `Devesh Gautam — Projects` -
`Devesh Gautam — Blogs`

Use real content and accurate descriptions. Do not add fake SEO keyword
paragraphs.

If blog content is authored in Markdown or MDX, render semantic
headings, paragraphs, lists, code and images. Keep the article text
crawlable in the HTML rather than loading it only after a client-side
interaction.

------------------------------------------------------------------------

# 13. Detailed acceptance checklist

## Visual identity

-   [ ] Near-black outer background.
-   [ ] Warm grayscale screen surface.
-   [ ] Restrained orange accent.
-   [ ] Retro display font for major headings.
-   [ ] Readable body font.
-   [ ] Monospace metadata.
-   [ ] Pixelated border system.
-   [ ] Original pixel icons.
-   [ ] Dithered decorative artwork.
-   [ ] Subtle CRT scanlines.
-   [ ] Subtle vignette.
-   [ ] No generic SaaS gradients or glass cards.

## Projects page

-   [ ] `/` is the Projects landing page.
-   [ ] Hero introduces Devesh with accurate copy.
-   [ ] Computer / Macintosh-inspired visual is present.
-   [ ] Projects icon / action scrolls to archive.
-   [ ] Blogs icon / action navigates to `/blogs`.
-   [ ] Project entries are data-driven.
-   [ ] Project links work.
-   [ ] Empty state is intentional if no project data exists.
-   [ ] Footer is present.

## Blogs page

-   [ ] `/blogs` loads directly.
-   [ ] Archive title and supporting copy are present.
-   [ ] Blog rows show available metadata.
-   [ ] Article reader works without adding another route.
-   [ ] Browser back behavior is sensible.
-   [ ] Long-form text is readable.
-   [ ] Empty state is intentional if there are no posts.

## CRT transition

-   [ ] Internal nav click triggers power-down.
-   [ ] Screen collapses to a horizontal line.
-   [ ] Line contracts / disappears.
-   [ ] Destination powers on from a line.
-   [ ] Transition does not trigger on external links.
-   [ ] Active route click does not cause a pointless animation.
-   [ ] Rapid clicks cannot corrupt navigation.
-   [ ] Browser back / forward works.
-   [ ] Direct route load works.
-   [ ] Refresh works.
-   [ ] Reduced-motion preference is respected.
-   [ ] A failed transition cannot leave the screen black.

## Responsive and accessibility

-   [ ] Desktop layout works.
-   [ ] Tablet layout works.
-   [ ] Mobile layout works.
-   [ ] No horizontal overflow.
-   [ ] Tap targets are comfortable.
-   [ ] Keyboard navigation works.
-   [ ] Focus styles are visible.
-   [ ] Semantic HTML is used.
-   [ ] Text contrast remains readable.
-   [ ] CRT overlays do not block interaction.

## Deployment

-   [ ] Existing Cloudflare setup is preserved.
-   [ ] Existing GitHub connection is preserved.
-   [ ] Production build succeeds.
-   [ ] Both routes work on the deployed domain.
-   [ ] Deep links and refreshes work.
-   [ ] No console errors.
-   [ ] No broken image or font requests.

------------------------------------------------------------------------

# 14. Implementation order

Build in this order. Do not begin with decorative effects.

**Phase 1 --- Audit** - Inspect the existing codebase and deployment
configuration. - Identify the actual stack. - Locate existing content
and assets. - Report the plan before destructive changes.

**Phase 2 --- Foundation** - Define design tokens. - Load fonts. -
Establish global layout and responsive containers. - Build shared
navigation and footer. - Build the two routes with real semantic
structure.

**Phase 3 --- Main visual system** - Build the computer / Macintosh
window. - Create pixel borders and icons. - Add dithered decorative
artwork. - Build the Projects archive and Blogs archive.

**Phase 4 --- Signature transition** - Implement the global CRT
transition controller. - Add power-down, line, black interval and
power-on phases. - Test navigation edge cases. - Add reduced-motion
fallback.

**Phase 5 --- Polish** - Add scanlines and vignette. - Tune typography
and spacing. - Add hover / pressed states. - Optimize images and
fonts. - Test mobile layouts and accessibility.

**Phase 6 --- Verification** - Run lint / typecheck / tests if
configured. - Run production build. - Test direct navigation to both
routes. - Test refresh, browser history and external links. - Verify
Cloudflare deployment. - Report files changed and any content
placeholders that need the owner's input.

------------------------------------------------------------------------

# 15. Final instruction to the AI coding agent

Treat this document as the design and behavior contract.

Do not simply create a generic portfolio. The intended result is a
small, highly art-directed retro computer interface with two
destinations: Projects and Blogs.

Prioritize the following in this order:

1.  **The visual identity:** dark CRT atmosphere, grayscale dither,
    pixel geometry and vintage Macintosh interface.
2.  **The information architecture:** only Projects and Blogs as primary
    pages.
3.  **The signature television transition:** screen collapses to a
    horizontal line on navigation, then powers back on.
4.  **Readability and responsiveness:** it must still behave like a
    professional portfolio.
5.  **Performance and deployment stability:** preserve the existing
    GitHub and Cloudflare setup.

Inspect the existing repository before changing anything. Reuse its
working framework and deployment configuration. Use real project and
blog content where present. If content is missing, create clearly
labelled placeholders and tell the owner exactly what needs to be
replaced.

The final experience should feel like this:

**A visitor switches on an old computer. The screen glows. They open the
Projects folder, explore the work, switch the machine off with a
beautiful CRT line-collapse effect, and power it back on into the Blogs
archive.**

That interaction and atmosphere should make deveshgautam.com memorable.
