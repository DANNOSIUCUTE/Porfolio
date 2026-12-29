# Portfolio Redesign Proposal

## Technical × Editorial Design Language

**Project:** Tran Le Bao Duy --- Cybersecurity Portfolio\
**Current site:** https://porfolio-black-two.vercel.app/en/\
**Design direction:** Technical × Editorial\
**Status:** Proposed improvements --- implementation pending

------------------------------------------------------------------------

## 1. Executive Summary

The portfolio should retain its existing dark technical identity while
improving clarity, hierarchy, consistency, and the presentation of
engineering work.

The proposed direction combines:

-   **Technical:** precise language, credible project evidence,
    structured metadata, and engineering-focused content.
-   **Editorial:** confident typography, intentional whitespace,
    asymmetric layouts, and a clear reading rhythm.
-   **Minimal:** restrained color, subtle interactions, and minimal
    decorative effects.

The goal is not to turn the portfolio into a simulated SOC dashboard. It
should remain a professional personal portfolio that makes it easy for
recruiters and technical reviewers to understand the candidate's focus,
experience, and evidence of practical skills.

### Core design principle

> Engineering precision meets editorial clarity.

### Recommended approach

Refine the current website rather than rebuilding it from scratch.
Preserve working content, routes, language support, and existing
functionality unless a specific issue justifies changing them.

------------------------------------------------------------------------

## 2. Design System

The following values are a proposed starting point. They should be
checked against the existing site and consolidated into reusable design
tokens.

### 2.1 Color palette

  --------------------------------------------------------------------------
  Token                      Proposed value          Usage
  -------------------------- ----------------------- -----------------------
  `--color-canvas`           `#080A0D`               Main page background

  `--color-surface`          `#11151B`               Cards, panels,
                                                     navigation

  `--color-surface-raised`   `#171D25`               Hovered or elevated
                                                     surfaces

  `--color-border`           `#202832`               Dividers and card
                                                     outlines

  `--color-accent`           `#B7F5D8`               Primary accent, key
                                                     links, selected states

  `--color-text`             `#E9EDF2`               Main text

  `--color-muted`            `#89939F`               Supporting text and
                                                     metadata

  `--color-danger`           Use a restrained red    Actual security
                                                     warnings or errors only

  `--color-success`          Use a restrained green  Verified positive
                                                     status only
  --------------------------------------------------------------------------

**Color rules**

-   Use one primary accent color consistently.
-   Do not color every heading, tag, or icon with the accent.
-   Maintain sufficient contrast for body text and interactive elements.
-   Do not communicate status through color alone; include text or an
    icon.
-   Avoid excessive gradients, neon glow, and RGB effects.

### 2.2 Typography

Recommended font roles:

  -----------------------------------------------------------------------
  Role                    Suggested font          Usage
  ----------------------- ----------------------- -----------------------
  Display / headings      Manrope                 Hero and section
                                                  headings

  Body                    Inter                   Paragraphs,
                                                  descriptions,
                                                  navigation

  Technical metadata      JetBrains Mono          Dates, labels,
                                                  technical identifiers,
                                                  compact metadata
  -----------------------------------------------------------------------

Suggested desktop type scale:

  Element               Suggested size
  ------------------- ----------------
  Hero heading                48--64px
  Section heading             28--36px
  Project title               20--24px
  Body text                   14--16px
  Metadata / labels           12--13px

Use a fluid type scale where practical. On mobile, reduce display sizes
without making body copy difficult to read. Keep line lengths
comfortable, especially for long project descriptions.

### 2.3 Layout and spacing

  Element                   Suggested value
  ------------------------- -----------------------------------------
  Main content max-width    1120--1200px
  Desktop section spacing   88--120px
  Card padding              24--32px
  Card radius               8--14px
  Standard border           1px solid border token
  Desktop grid              12-column or equivalent responsive grid

Use whitespace to separate sections and ideas. Avoid compressing every
skill, credential, and project detail into the first viewport.

### 2.4 Component principles

-   Prefer consistent, reusable cards over one-off visual treatments.
-   Keep borders subtle and surfaces distinct from the page background.
-   Use consistent badge sizes and spacing.
-   Reserve monospace typography for technical context, not long
    paragraphs.
-   Keep shadows subtle or omit them where borders provide enough
    separation.

------------------------------------------------------------------------

## 3. Information Architecture

Recommended high-level section order:

1.  Hero / Introduction
2.  Experience
3.  Featured Projects
4.  Technical Capabilities
5.  Certifications & Credentials
6.  Education
7.  Contact

Keep navigation labels short and predictable. If a separate GitHub
Repositories section duplicates project links, consider removing it or
converting it into a compact set of supplementary repository links.

The English and Vietnamese versions should share the same information
architecture and visual system.

------------------------------------------------------------------------

## 4. Section-by-Section Recommendations

### 4.1 Hero --- establish identity quickly

**Objective:** Let visitors understand who the candidate is, what area
they work in, and where to find evidence of their work within a few
seconds.

Recommended content hierarchy:

1.  Name
2.  Primary professional title
3.  One-sentence professional summary
4.  A small set of focus areas
5.  Primary actions: CV, GitHub, Contact

Suggested positioning:

**Tran Le Bao Duy**\
**IT Security Engineer**

Cybersecurity · Detection Engineering · Security Research

Suggested summary:

> Building security tools, investigating threats, and engineering
> defensive solutions across web applications and systems.

Suggested focus labels:

-   Security Operations
-   Security Monitoring
-   Web Application Security
-   Detection Engineering

Only show an "Open to Work" or availability indicator if it is currently
accurate.

**Layout recommendation**

-   Desktop: two-column or asymmetrical editorial layout.
-   Mobile: single-column layout with the title and primary action
    visible early.
-   Avoid showing every credential, tool, and personal detail in the
    hero.
-   Keep the primary CTA visually prominent without making every link a
    button.

### 4.2 Experience --- use a compact editorial timeline

Present each role with:

-   Role title
-   Organization
-   Date range
-   One-line scope
-   Three to five concise contribution bullets
-   Relevant tools or technologies

For the EHUB CBCentres experience, prioritize verifiable contributions
related to web development and application security testing.

Possible content structure:

**IT Intern --- EHUB CBCentres**\
*Web Development & Application Security*\
*July--September 2026*

Selected contributions: - Web application security testing using OWASP
ZAP and manual techniques. - HTTP request and response analysis for
common web vulnerabilities. - Validation and documentation of security
findings. - Frontend integration with backend APIs.

Technologies should only be listed when they were actually used during
the role.

Avoid unsupported claims about ownership, production impact, or
vulnerability discoveries. Make the distinction between internship
tasks, academic work, and independent projects clear.

### 4.3 Projects --- create an editorial showcase

This should be one of the strongest sections of the portfolio.

Recommended presentation:

-   Give the most relevant projects larger showcase cards.
-   Alternate image and text placement where appropriate.
-   Use actual screenshots, architecture diagrams, test output, or
    project-specific visuals.
-   Keep project descriptions concise; link to detailed reports for
    deeper technical information.
-   Make repository and technical-report links easy to find.

Recommended project card structure:

1.  Project category
2.  Project name
3.  One-sentence purpose
4.  Real project screenshot or diagram
5.  Two or three verified metrics or technical highlights
6.  Technology stack
7.  Links: Source Code / Technical Report / Demo, where available

#### Project 1 --- PDF Steganography Suite v2

Suggested positioning:

**Security Research / DFIR / Cryptography**

Describe the project in terms of its actual capabilities, security
controls, and forensic analysis workflow.

Potential technical highlights, subject to verification: - AES-256-GCM
authenticated encryption - Argon2id-based password derivation - DFIR
scanning and detection capabilities - Security-focused test coverage

Use a screenshot of the actual application or a clear
architecture/workflow diagram rather than generic cybersecurity stock
imagery.

#### Project 2 --- DannoIDS

Suggested positioning:

**Detection Engineering / Machine Learning / Web Security**

Suggested description:

> A machine-learning-based web application intrusion detection project
> designed to analyze HTTP activity and identify suspicious requests.

Show only metrics measured by the current, documented evaluation
process. For each metric, explain its meaning and context in the
technical report.

Potential highlights: - Accuracy - Macro F1 - Inference latency -
Detection workflow or architecture

Do not present accuracy alone as proof of detection quality. Include
class balance, evaluation split, dataset context, and precision/recall
where relevant in the detailed report.

#### Project 3 --- Web-Based Remote Control & Management System

Suggested positioning:

**Systems Programming / Security Research**

Describe the project accurately and make its legitimate testing context
explicit. Focus the portfolio narrative on architecture, endpoint
telemetry, communication patterns, access controls, and defensive
analysis where those elements are genuinely part of the implementation.

Avoid language that could imply unauthorized access or deployment
against third-party systems.

### 4.4 Technical Capabilities --- replace subjective progress bars

Avoid arbitrary percentage bars such as "Python 90%" or "Linux 80%."
They are difficult for visitors to interpret and are not independently
verifiable.

Use grouped capabilities instead:

**01 / Security Operations** - ELK Stack - Alert triage - Log analysis -
Incident detection - Vulnerability assessment

**02 / Network & Application Security** - Wireshark - Nmap - OWASP ZAP -
TCP/IP - HTTP - DNS

**03 / Detection Engineering** - Python - LightGBM - Scikit-learn -
Feature engineering

**04 / Programming & Automation** - Python - C++ - Bash - PowerShell -
Golang - C#

**05 / Systems & Infrastructure** - Linux - Windows - Docker - VMware -
Git

Treat this list as a content draft, not an assertion that every item has
the same proficiency level. Keep only skills that can be supported by
practical use, coursework, or projects. Where useful, distinguish
"hands-on," "working knowledge," and "familiarity."

### 4.5 Certifications & Credentials --- emphasize verification

Recommended presentation:

-   Feature the Google Cybersecurity Professional Certificate.
-   Provide a verification link when available.
-   Move detailed module lists into an accordion or expandable area.
-   Display language credentials in a compact format.
-   Include the year earned or taken where relevant.

For IELTS, clearly show the test year. Do not imply that an older result
is still valid for applications that require a currently valid score.

### 4.6 Education --- keep it concise and accurate

Suggested format:

**Bachelor of Information Technology**\
Computer Networks and Telecommunications --- Cybersecurity Orientation\
University of Science, VNUHCM · 2022--2026

Verify the official degree wording, graduation date, and GPA against
official academic records before publishing. Do not use an assumed GPA
or degree title.

### 4.7 Contact --- make the next step obvious

Use a short closing statement and a clear email link.

Suggested copy:

**Let's build something secure.**

Open to opportunities in Security Operations, Detection Engineering, and
IT Security.

Prioritize: - Email - LinkedIn - GitHub - Download CV

Avoid repeating the full contact details in multiple sections unless
there is a clear usability reason.

------------------------------------------------------------------------

## 5. Interaction and UX

### Navigation

-   Use a restrained sticky navigation bar.
-   Highlight the active section when practical.
-   Keep navigation labels short.
-   Ensure keyboard users can reach every link and control.
-   Preserve the user's current language when navigating within that
    language.

### Micro-interactions

Use subtle, functional interactions:

  -----------------------------------------------------------------------
  Element                             Recommended behavior
  ----------------------------------- -----------------------------------
  Project card                        Slight lift, border or accent
                                      change

  Text link                           Underline or color transition

  Navigation item                     Clear hover and active state

  CTA                                 Visible hover, focus, and pressed
                                      states

  Page entrance                       Optional subtle fade

  Section navigation                  Smooth scrolling, respecting
                                      reduced-motion preferences
  -----------------------------------------------------------------------

Avoid: - Continuous animated backgrounds - Excessive terminal typing
effects - Large parallax effects - Long page transitions - Motion that
delays access to content

### Accessibility

-   Use semantic headings in a logical order.
-   Provide descriptive alt text for meaningful images.
-   Ensure visible keyboard focus.
-   Maintain adequate text/background contrast.
-   Do not rely on color alone to communicate meaning.
-   Respect `prefers-reduced-motion`.
-   Ensure buttons and links have clear accessible names.

------------------------------------------------------------------------

## 6. Responsive Design

### Desktop

-   Use an editorial grid with a controlled content width.
-   Allow featured projects to use wider layouts.
-   Maintain consistent section spacing.
-   Keep metadata aligned and readable.

### Tablet

-   Reduce grid columns gracefully.
-   Avoid narrow text columns.
-   Stack project media and text when necessary.

### Mobile

-   Use a single-column layout.
-   Keep the hero title, summary, and primary action easy to find.
-   Stack project metrics instead of squeezing them into narrow columns.
-   Ensure badges wrap naturally.
-   Avoid horizontal overflow.
-   Use touch targets of approximately 44 × 44px where practical.
-   Keep body text comfortably readable.

Test at representative viewport widths, including approximately 375px,
768px, 1024px, and 1440px.

------------------------------------------------------------------------

## 7. Visual Assets

Prioritize authentic evidence over generic stock imagery.

Recommended assets:

-   Actual application screenshots
-   Project architecture diagrams
-   Detection workflow diagrams
-   Sanitized log or test-output screenshots
-   Relevant charts from documented evaluations

Before publishing screenshots: - Remove credentials, tokens, personal
information, and private IPs where necessary. - Do not expose real user
data or confidential organization information. - Label illustrative or
synthetic data clearly. - Ensure screenshots are legible at the rendered
size.

------------------------------------------------------------------------

## 8. Implementation Guidance for the Existing Astro Project

The redesign should be implemented within the current Astro codebase
unless a technical limitation requires a larger change.

Recommended implementation sequence:

1.  Inspect the current component structure, global styles, and page
    routes.
2.  Identify existing repeated patterns before creating new components.
3.  Define shared color, typography, spacing, and radius tokens.
4.  Refine global layout and navigation.
5.  Update the hero section.
6.  Refactor project cards into reusable components.
7.  Update experience, skills, credentials, education, and contact
    sections.
8.  Verify both English and Vietnamese content.
9.  Test responsive behavior and accessibility.
10. Run a production build and check for regressions.

Suggested reusable component boundaries (adapt to the existing
architecture):

-   `SiteHeader`
-   `HeroSection`
-   `SectionHeading`
-   `ExperienceItem`
-   `ProjectShowcase`
-   `ProjectMetric`
-   `SkillGroup`
-   `CredentialCard`
-   `ContactSection`
-   `SiteFooter`

Do not introduce a new UI framework or animation library unless there is
a clear need. Prefer the project's existing styling approach and
dependencies.

### Suggested design token structure

Adapt naming to the existing CSS architecture:

``` css
:root {
  --color-canvas: #080A0D;
  --color-surface: #11151B;
  --color-surface-raised: #171D25;
  --color-border: #202832;
  --color-accent: #B7F5D8;
  --color-text: #E9EDF2;
  --color-muted: #89939F;

  --content-width: 1180px;

  --radius-card: 12px;
  --radius-control: 8px;

  --space-section: clamp(5.5rem, 9vw, 7.5rem);
  --space-card: clamp(1.25rem, 2.5vw, 2rem);
}
```

This is a starting proposal. Check existing styles and avoid defining
duplicate tokens.

------------------------------------------------------------------------

## 9. Prioritized Roadmap

### Phase 1 --- Visual refinement

**Priority: High**

-   [ ] Audit existing colors and consolidate design tokens.
-   [ ] Standardize typography and heading hierarchy.
-   [ ] Refine hero layout and content priority.
-   [ ] Redesign featured project presentation.
-   [ ] Standardize card, border, badge, and spacing styles.
-   [ ] Remove unnecessary visual duplication.

**Completion criteria:** The main sections use a consistent visual
system, and visitors can identify the candidate's focus and strongest
projects quickly.

### Phase 2 --- UX and responsive refinement

**Priority: High**

-   [ ] Improve sticky navigation and active-section states.
-   [ ] Add consistent hover, focus, and pressed states.
-   [ ] Verify mobile navigation.
-   [ ] Test project cards at tablet and mobile widths.
-   [ ] Verify English/Vietnamese navigation and content parity.
-   [ ] Check keyboard navigation and reduced-motion behavior.

**Completion criteria:** Core content and actions remain easy to use on
desktop, tablet, and mobile.

### Phase 3 --- Polish and quality assurance

**Priority: Medium**

-   [ ] Replace generic imagery with authentic project assets.
-   [ ] Optimize image sizes and loading behavior.
-   [ ] Review metadata, page titles, and descriptions.
-   [ ] Check semantic HTML and accessibility.
-   [ ] Review performance and layout shifts.
-   [ ] Verify external links, CV downloads, and repository links.
-   [ ] Review publicly exposed information and security headers.

**Completion criteria:** The site is production-ready, links work,
content is accurate, and no obvious accessibility or responsive
regressions remain.

------------------------------------------------------------------------

## 10. Acceptance Checklist

Before considering the redesign complete:

### Visual consistency

-   [ ] One coherent dark palette is used throughout.
-   [ ] Accent color is applied selectively.
-   [ ] Heading, body, and technical typography have distinct roles.
-   [ ] Section spacing and card styles are consistent.
-   [ ] Decorative effects do not compete with content.

### Content quality

-   [ ] Professional positioning is immediately clear.
-   [ ] Project descriptions explain purpose and contribution.
-   [ ] Metrics are accurate and have supporting context.
-   [ ] Experience and education details are verified.
-   [ ] Credentials include dates and verification links where
    available.
-   [ ] English and Vietnamese content are consistent.

### Functionality

-   [ ] Navigation works.
-   [ ] CV download works.
-   [ ] GitHub and project links work.
-   [ ] Contact links work.
-   [ ] Language switching works.
-   [ ] No horizontal overflow at mobile widths.
-   [ ] Keyboard focus is visible.
-   [ ] Reduced-motion preference is respected.

### Technical quality

-   [ ] Astro production build succeeds.
-   [ ] No major console errors.
-   [ ] Images have appropriate dimensions and alt text.
-   [ ] No secrets or private information appear in public assets.
-   [ ] Metadata and social preview are configured.

------------------------------------------------------------------------

## 11. Final Design Direction

**Keep the existing identity. Refine the execution.**

The final portfolio should feel:

-   Technical, but not like a dashboard template.
-   Minimal, but not empty or generic.
-   Editorial, but still easy to scan.
-   Confident, but not exaggerated.
-   Visually polished, while keeping evidence and accuracy at the
    center.

The strongest version of this portfolio is one where the design supports
the engineering story: the candidate understands security, builds
practical tools, documents technical work, and communicates it clearly.

**Design statement:**\
*Technical × Editorial --- a portfolio built around engineering
credibility and visual clarity.*
