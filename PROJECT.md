# BARMAGNA — Project Overview

> **Document:** PROJECT.md
>
> **Project:** BARMAGNA (برمجنا) — Official Team & Studio Website
>
> **Repository:** [BARMAGNA/website](https://github.com/BARMAGNA/website)
>
> **Status:** Active development — initial public-facing website
>
> **Purpose:** Living product and project brief for team members, contributors, designers, developers, and AI coding agents.

## 1. Executive summary

BARMAGNA is an emerging, independent software engineering and creative technology team based in Egypt. It brings together ambitious people with complementary skills who want to improve their craft, learn through real work, build useful digital products, and grow together as a professional technology studio.

This repository contains the official BARMAGNA website. The website is both the team's public digital identity and one of its own engineering projects. It introduces the people and ideas behind BARMAGNA, showcases the work they create, explains the services they can provide, and helps potential clients and collaborators begin a conversation.

The website is not an individual portfolio, a generic agency template, or a fictional enterprise marketing site. It represents a real team at an early stage of its journey. It should demonstrate technical ability, thoughtful design, collaboration, curiosity, and professional ambition through genuine work rather than exaggerated claims.

**Core idea:** Different disciplines, shared purpose. We learn by building, and we build as a team.

## 2. About BARMAGNA

### 2.1 Who we are

BARMAGNA started as a collective effort by people who share an interest in technology and want to turn their individual abilities into something meaningful together. Each member contributes a different perspective and area of expertise. The team connects design, software engineering, and creative production to solve problems and develop digital experiences.

The organization is still growing. Its identity should communicate confidence in what it can build, honesty about its present capabilities, and a commitment to continuous improvement. It should not imply a particular legal entity, company size, commercial track record, or maturity level that has not been verified.

### 2.2 Mission

Bring complementary technical and creative skills together to turn ideas into useful, thoughtfully designed digital products and systems, while creating an environment in which team members can develop through collaboration and practical experience.

### 2.3 Vision

Grow BARMAGNA into a trusted technology partner and a sustainable independent studio, recognized for meaningful projects, responsible engineering, thoughtful digital experiences, and the people behind the work.

The vision is an ambition, not a claim about achievements already made.

### 2.4 Values and working mindset

- **Learning through building:** Apply knowledge to real problems, review outcomes, and improve with each iteration.
- **Collaboration:** Share knowledge, respect different disciplines, and take responsibility for the quality of collective work.
- **Engineering with purpose:** Choose solutions that fit the problem instead of introducing complexity for its own sake.
- **Creative curiosity:** Explore new ideas and technologies where they can improve the experience or result.
- **Honesty and accountability:** Be transparent about capabilities, limitations, project status, and commitments.
- **Long-term thinking:** Favor accessible, maintainable, adaptable products over short-lived demonstrations.

## 3. Website objectives

The website must support both the team's development and its external professional presence.

| Objective              | What the website should achieve                                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Establish identity     | Make it immediately clear what BARMAGNA is, who it represents, and why it exists.                                                         |
| Demonstrate capability | Present real projects, experiments, technical decisions, and digital experiences as evidence of skills.                                   |
| Attract opportunities  | Help potential clients understand relevant services and contact the team about a project.                                                 |
| Represent the people   | Show real team members, their roles, and how their contributions complement one another.                                                  |
| Communicate ideas      | Provide a place for internal products, early concepts, and work in progress to be shared honestly.                                        |
| Demonstrate quality    | Make the website itself a credible example of frontend engineering, design systems, motion, accessibility, and responsive implementation. |
| Support growth         | Allow projects, services, team profiles, and content to evolve without requiring a complete website redesign.                             |

### Desired visitor journey

Understand what BARMAGNA does → discover who is behind it → explore evidence of its work → identify a relevant service → meet the people → start a conversation.

Visitors should also be able to enter through any dedicated page and understand its purpose without first visiting the homepage.

## 4. Intended audiences

| Audience                               | Primary need                                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Founders and small businesses          | Understand whether the team can help turn an idea into a digital product or improve an existing workflow. |
| Organizations and product teams        | Discover relevant development, integration, automation, or creative technology capabilities.              |
| Potential collaborators                | Understand the team's interests, skills, approach, and current projects.                                  |
| Developers and creative professionals  | Explore genuine technical work and the people contributing to it.                                         |
| Existing team members and contributors | Have a consistent place to represent their work and share the studio's direction.                         |

These are intended audience segments, not verified customer demographics.

## 5. Capability areas

The following four areas define the current public-facing service direction. Specific deliverables, technology choices, availability, pricing, and support commitments must be confirmed for each engagement.

### 5.1 Web & mobile applications

Design and development of customer-facing products, websites, web applications, mobile experiences, dashboards, and internal tools that fit the people and workflows they serve.

### 5.2 APIs & backend systems

Backend development, application architecture, APIs, databases, data flows, and integrations connecting the systems a product or business depends on.

### 5.3 AI & automation

Practical AI-enabled features, workflow automation, intelligent assistants, and integrations that simplify recurring tasks or help people work more effectively. AI solutions should be appropriate to the problem and include suitable human oversight and data safeguards.

### 5.4 Motion & digital production

Creative technology combining interactive interfaces, animation, motion design, 3D visuals, and digital production. Visual experiences should support communication and usability rather than exist only for spectacle.

Product thinking and interface design are cross-cutting disciplines that contribute to these areas. They should not be presented as separate commercial commitments unless the team confirms that positioning.

## 6. Information architecture

The site uses a homepage with concise previews and dedicated routes for deeper information.

| Navigation label | Route     | Homepage anchor | Purpose                                                                   |
| ---------------- | --------- | --------------- | ------------------------------------------------------------------------- |
| Home             | /         | #home           | Introduce BARMAGNA and guide visitors toward relevant content.            |
| Who we are       | /about    | #about          | Explain the team's origin, identity, mindset, and collaborative approach. |
| Projects         | /projects | #projects       | Showcase actual work and its development status.                          |
| Services         | /services | #services       | Explain capabilities and potential deliverables.                          |
| Meet the team    | /team     | #team           | Introduce real people and their responsibilities.                         |
| Contact          | /contact  | #contact        | Provide verified ways to start a conversation.                            |

The primary navigation currently links to dedicated routes. Homepage sections retain meaningful anchors for in-page links and navigation where appropriate. Do not silently replace route-based navigation with anchor-only navigation.

The homepage is a curated introduction, not a duplicate of all dedicated pages. Detailed routes should expand on their subject rather than repeat the same preview.

## 7. Homepage content architecture

Maintain the established section order.

### 7.1 Hero — What we do

Communicate the studio's positioning, areas of work, and next actions immediately.

- Current headline: **We build software that fits your work.**
- Rotating discipline messaging introduces software engineering, web and mobile applications, APIs and connected systems, AI and workflow automation, and motion and digital production.
- Primary CTA: **Explore our work** → /projects.
- Secondary CTA: **Our services** → /services.
- Preserve the centered headline and CTA composition, current navigation, entrance experience, and established visual direction.
- The existing globe, background effects, and technology cloud should support the content, not compete with it. Globe connections are illustrative, not evidence of offices, clients, or international operations. Technology icons do not imply vendor partnerships or verified expertise in every listed tool.

### 7.2 Who we are — Why we exist

Explain BARMAGNA as a group of people developing their skills through real projects and shared responsibility.

The current identity statement is **We learn by building. We build as a team.** The section includes the team's story, Egypt-based identity, a link to the team, and a connected workflow illustration showing design, frontend, and backend disciplines contributing to apps, APIs, and automation.

Further refinement may introduce distinct narrative modules for mindset, collaboration, approach, and ambition. The integration diagram and asymmetric editorial or bento compositions are useful design references, but individual blocks and layouts remain subject to review.

Keep the human story central. This is not another services list or technology logo wall.

### 7.3 Projects — Evidence of our work

Show what the team is actually building, with genuine screenshots, clear descriptions, and truthful project status.

The BARMAGNA website itself is the currently documented project. Additional internal projects, experiments, and client work should be added only when real content and publication permission are available.

Recommended project records include a title, slug, short summary, problem or purpose, category, status, project type, preview assets, actual technologies, and available repository, live demo, or case-study links.

Distinguish concepts, work in development, released products, and client work. Do not fabricate results or imply client delivery for internal experiments.

### 7.4 Services — How we can help

Introduce the four capability areas in Section 5. Explain problems they address and practical deliverables rather than presenting a stack of buzzwords.

Use distinct, meaningful visual treatments for each area. Link visitors to the dedicated Services page for more detail and an appropriate inquiry action.

### 7.5 Meet the team — The people behind the work

Introduce real members through their names, responsibilities, short biographies, relevant skills, approved portraits, and verified professional links.

Emphasize how complementary roles contribute to a shared outcome. Avoid invented team members, stock photos presented as staff, unapproved personal information, or inflated job titles. The final layout should reflect the actual team size.

### 7.6 Contact — Start a conversation

Give visitors a straightforward way to describe their idea, technical challenge, or collaboration opportunity.

The current verified public channel in the repository is the BARMAGNA GitHub organization. A business email, project inquiry form, and additional contact channels may be introduced after they are confirmed and configured.

Any future form must validate inputs, handle errors and submission states, protect personal data, and connect to a working delivery mechanism. Never show a false submission success or promise an unconfirmed response time.

## 8. Brand, experience, and content principles

The visual authority is [DESIGN.md](./DESIGN.md). Its approved brand identity must be preserved; proposed UI defaults may be refined through deliberate design review.

The design language is **Engineered Clarity**: premium, precise, modular, calm, technologically credible, and accessible.

- Use the approved BARMAGNA logo and symbol assets without redrawing, recoloring, or distorting the artwork.
- Follow semantic design tokens and approved palette: Deep Graphite #0F1114, Muted Sage #8FAF9A, Warm Amber #D69234, Soft Ivory #F5F2E9, and Slate Gray #66707A.
- Maintain the established dark-first visual direction while respecting the light-theme considerations in DESIGN.md.
- Use a consistent typographic hierarchy, shared container system, purposeful whitespace, and reusable section headings.
- Build a cohesive visual story across sections rather than using the same card grid everywhere.
- Use motion to reveal content, communicate connections, and support interactions. Do not make reading or navigation depend on an animation completing.
- Preserve the established introductory brand experience and provide a practical path to the content when animation is skipped, unavailable, or reduced.
- Do not reintroduce the abandoned futuristic city, image-based parallax, UFO, or floating processor directions unless the team explicitly changes the brief.
- Avoid generic SaaS templates, excessive neon, decorative dashboards, unnecessary visual noise, and components that serve no informational purpose.

### Voice and editorial rules

The current website uses English. Write clear, concise, approachable, and technically credible copy. Speak as a team using “we” and “our” where appropriate. Explain what we build in terms people can understand.

Use honest language about the studio's early stage without undermining its professionalism. Do not invent clients, testimonials, awards, certifications, revenue, years of experience, project metrics, geographic presence, service guarantees, or partnerships.

Arabic and RTL support are potential future considerations, not a claim of an implemented bilingual website.

## 9. Technical baseline and current implementation

This section describes the repository as reviewed on 2026-12-09 (base commit 7b84f13c2c5fe2620a3427f9b66dba5d45101121). It is a snapshot, not a permanent dependency lock. Always inspect the current branch, package.json, and lockfile before implementing changes.

| Area                 | Repository baseline                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------ |
| Framework            | Next.js App Router, React, TypeScript                                                                        |
| Styling and UI       | Tailwind CSS, shadcn tooling, Base UI, project semantic tokens                                               |
| Animation            | GSAP, Motion, Lenis, existing CSS and animation hooks                                                        |
| Interactive graphics | Three.js, React Three Fiber, Drei, three-globe, OGL                                                          |
| Icons and media      | Lucide, local brand and technology assets, Next.js image and font tooling, Cloudinary integration dependency |
| Form tooling         | React Hook Form and Zod are installed; this does not establish a working contact backend                     |
| Engineering tooling  | ESLint, Prettier, TypeScript checks, Husky, lint-staged, commitlint, Graphify                                |

The presence of a dependency does not mean it is actively used in every feature. Avoid unnecessary additional libraries.

### Existing architecture

| Location                 | Responsibility                                                      |
| ------------------------ | ------------------------------------------------------------------- |
| src/app/page.tsx         | Homepage composition                                                |
| src/app/[page]/page.tsx  | Dedicated studio routes and route metadata                          |
| src/app/layout.tsx       | Root document, fonts, and default metadata                          |
| src/app/globals.css      | Shared styles and design tokens                                     |
| src/components/sections/ | Dedicated homepage sections                                         |
| src/components/hero/     | Hero-specific components and visuals                                |
| src/components/about/    | About-specific workflow visual                                      |
| src/components/layouts/  | Navigation and page entrance                                        |
| src/components/ui/       | Reusable UI and motion primitives, including SectionHeading         |
| src/constants/           | Navigation, hero, about, service, and other structured content      |
| src/hooks/               | Reusable animation and viewport behavior                            |
| src/lib/ and src/utils/  | Shared technical utilities                                          |
| public/                  | Brand assets, intro video, technology icons, and other static media |

The current homepage contains independently implemented Hero and About sections. Projects, Services, Meet the Team, and Contact are still presented through a shared summary-section pattern. Dedicated routes exist through the dynamic page structure; most remain initial content layouts. The About component is reused on its dedicated page.

The current implementation is not a finished website. Local, uncommitted work may differ from the remote repository.

## 10. Implementation roadmap

The roadmap describes intended work, not a completion claim or fixed delivery schedule.

| Phase                  | Scope                                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1. Foundation          | Establish brand assets, design system, navigation, documentation, and engineering tooling.                                      |
| 2. Homepage            | Refine Hero and About; implement purposeful Projects, Services, Team, and Contact previews.                                     |
| 3. Dedicated pages     | Expand each route with appropriate detailed content and its own visual hierarchy.                                               |
| 4. Content and contact | Gather verified project records, team profiles, media, and contact details; implement real inquiry delivery if required.        |
| 5. Launch readiness    | Validate accessibility, responsiveness, performance, SEO, metadata, asset rights, error handling, and deployment configuration. |
| 6. Ongoing evolution   | Maintain content accuracy, improve the experience, and add genuine work as the team grows.                                      |

### Out of scope for the initial website unless separately approved

- Authentication, client dashboards, payment processing, e-commerce, or a complex CMS.
- Unnecessary backend services or databases for content that can be maintained directly in the repository.
- Unverified commercial commitments, invented portfolio entries, or speculative functionality.
- Rebuilding approved sections solely to introduce a new library or trend.

## 11. Quality requirements

- **Responsive:** Design for actual content and available space from narrow mobile screens through wide desktops. Avoid fixed-height clipping, horizontal overflow, or merely scaling desktop layouts down.
- **Accessible:** Use semantic headings, meaningful links, visible keyboard focus, adequate contrast, appropriate alternative text, and keyboard/touch equivalents for meaningful hover interactions. Target WCAG 2.2 AA where applicable and validate rather than assume compliance.
- **Motion:** Honor prefers-reduced-motion, keep essential content available without animation, and pause or simplify expensive nonessential effects outside the viewport.
- **Performance:** Optimize media, defer expensive noncritical graphics, reuse dependencies, and avoid unnecessary client-side rendering. Measure real browser behavior before making performance claims.
- **SEO:** Maintain meaningful route metadata, a clear heading hierarchy, internal links, and indexable content. Add canonical URLs, sitemap, and robots configuration when deployment details are confirmed.
- **Security and privacy:** Keep secrets out of source control, validate any future submitted data, collect only necessary personal information, and respect asset licensing and member consent.
- **Maintainability:** Follow existing component ownership, keep content separate from presentation when useful, and prefer focused, composable changes over speculative architecture.

## 12. Working with designers, developers, and AI agents

Read this document to understand **what** the project is and **why** it exists. Read DESIGN.md to understand how the brand should look and behave, and AGENTS.md to understand how changes must be researched, implemented, and validated.

For each new section or feature:

1. Inspect the current branch, local changes, existing implementation, relevant documentation, dependencies, and Graphify output when available.
2. Establish the visitor question, required content, and intended action.
3. Research relevant visual references and inspect the actual demos or accessible source before selecting components. Record what is being adapted and why.
4. Compose the section around BARMAGNA's content and identity; use third-party blocks as building materials, not as a substitute for design.
5. Implement within the existing architecture, preserve unrelated changes, and avoid duplicate dependencies or animation ownership.
6. Inspect actual rendered desktop, tablet, and mobile layouts. Validate navigation, animation, reduced motion, accessibility, and performance as relevant.
7. Run the applicable repository checks and report actual results, screenshots when appropriate, limitations, and remaining work.

Useful reference libraries include [React Bits](https://reactbits.dev/), [Aceternity UI](https://ui.aceternity.com/), [Shadcn Space](https://shadcnspace.com/), [Shadcn Blocks](https://www.shadcnblocks.com/), and [Magic UI](https://magicui.design/). These are research resources, not automatic dependency approvals. Respect their access and licensing requirements.

Use the repository's existing commands as documented in README.md: npm run check-format, npm run check-lint, npm run typecheck, and npm run build. Follow the existing commit convention and Graphify workflow.

## 13. Success criteria

The initial website is successful when a visitor can quickly understand who BARMAGNA is, what it builds, what real work supports its claims, who contributes to the team, and how to get in touch.

The site should feel professional and distinctive across screen sizes, preserve the approved identity, communicate honestly, and be maintainable by the team. Success should ultimately be evaluated through real visitor feedback, usability testing, project discovery, and qualified inquiries rather than invented engagement statistics.

## 14. Open decisions and content requirements

The following still require team confirmation before being published as facts or implemented as commitments:

- Final organization positioning, legal business details, and any registered company information.
- Actual member roster, responsibilities, biographies, and approved portraits.
- Additional project records, media, case studies, and permissions.
- Exact service scope, engagement process, availability, and commercial terms.
- Official business email, contact channels, and inquiry delivery workflow.
- Production domain, deployment details, analytics and privacy choices, and any localization requirements.
- Final section-specific copy, UI compositions, and motion behavior following review.

## 15. Documentation map

| File                                                 | Authority and responsibility                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [PROJECT.md](./PROJECT.md)                           | Product purpose, studio identity, audiences, site scope, content architecture, and roadmap |
| [DESIGN.md](./DESIGN.md)                             | Approved brand identity, design language, semantic tokens, and proposed UI standards       |
| [AGENTS.md](./AGENTS.md)                             | Engineering constitution, architecture and implementation rules, and agent workflow        |
| [README.md](./README.md)                             | Repository setup, development commands, and operational instructions                       |
| [GRAPHIFY_AGENT_SETUP.md](./GRAPHIFY_AGENT_SETUP.md) | Knowledge graph and agent integration workflow                                             |
| package.json and lockfile                            | Actual dependency and script definitions                                                   |
| Application source and content constants             | Current implemented behavior and published copy                                            |

Keep this document updated when the project direction, scope, or information architecture changes. Detailed technical choices belong in the relevant source or technical documentation; detailed brand rules belong in DESIGN.md. Do not use this overview to override explicit user decisions or approved project constraints.

---

BARMAGNA — an independent team learning through real work, connecting complementary skills, and building software and digital experiences with purpose.
