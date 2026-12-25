---
meta:
  contentType: How-to
contentPlan:
  overview: Canonical content files and publication rules
  goal: Update portfolio content while keeping public surfaces consistent
  audience: Contributors maintaining Steven Nguyen's portfolio content
  sections: Content ownership, projects, experience, education, skills, and colors
  openQuestions: []
---

# Update portfolio content

Most visible content lives in typed modules under [`src/data/`](../src/data/). This guide identifies the canonical files and publication rules for common updates.

## Find the content owner

Start with the module that owns the content you want to change:

| File              | Content                                                                       |
| ----------------- | ----------------------------------------------------------------------------- |
| `about.ts`        | Biography, location, profile details, and image                               |
| `ai-assistant.ts` | Assistant labels, starter prompts, and errors                                 |
| `contact.ts`      | Email address, hero invitation line, and typical response time                |
| `education.ts`    | Schools, courses, activities, awards, and images                              |
| `experience.ts`   | Work, volunteer, and project history                                          |
| `footer.ts`       | Footer links, locations, technology labels, and availability                  |
| `hero.ts`         | Name, role, call to action, and profile image                                 |
| `navigation.ts`   | Section navigation labels and targets                                         |
| `projects.ts`     | Project subtitles, descriptions, links, images, cover tags, and overview tags |
| `case-studies/`   | Long-form case study for each project that has one, imported by `projects.ts` |
| `skills.ts`       | Domain knowledge, featured site tools, and GitHub README badges               |

The hero renders `heroContent.tagline`. The `roles` array feeds the rotating title, which advances every 3 seconds.

`primaryCtaLabel` and `secondaryCtaLabel` control the contact and resume actions. The contact action uses `contactContent.email`. `exploreLabel` and `exploreHref` control the action that scrolls to `#projects`.

## Keep the website and GitHub profile consistent

Update the relevant `src/data/` module first. For biography or highlighted-project changes, also edit the matching copy in the root [`README.md`](../README.md). Only domain knowledge and skill badges have an automated sync. Maintain the profile biography and projects table manually.

The artificial intelligence (AI) assistant uses these data modules through [`src/lib/ai-context.ts`](../src/lib/ai-context.ts). Published projects and experience update its context without a separate content sync. Education context reads the full `educationItems` array, unlike the website's filtered list. Publication flags control presentation, not confidentiality: do not store private career information in this public repository.

## Add a project

Add an entry to `projectItems` in [`src/data/projects.ts`](../src/data/projects.ts). Every project requires `id`, `title`, `image`, `subtitle`, `description`, `coverTags`, and `tags`. `subtitle` and `coverTags` appear on the closed project card. `description` and the combined `coverTags` + `tags` list appear in the project details dialog. Set `published: true` to render it; omitted or false values remain hidden.

Every published project also gets a card on `/projects`, its own page at `/projects/<id>`, and a sitemap entry. These come from `projectItems`, so no route or sitemap edit is needed. Changing an `id` changes the page's URL.

### Add a case study

A case study is optional. Without one, the project page shows only the overview, links, and tech stack.

1. Create `src/data/case-studies/<id>.ts` and export a `ProjectCaseStudy` object. `problem`, `sections`, and `outcome` are required; `metrics` is optional. Separate paragraphs with a blank line (`\n\n`).
2. Import it in [`src/data/projects.ts`](../src/data/projects.ts) and set it as the project's `caseStudy`.

Setting `caseStudy` adds the narrative to the project page, a "Read the case study" link to the homepage dialog, and case-study links to the assistant context and the MCP `list_projects` tool.

Client components must not import values from `src/data/projects.ts`, because that ships every case study to the browser. Call `listProjectSummaries()` in a server component and pass the result as props, as [`src/app/page.tsx`](../src/app/page.tsx) does. Type-only imports are fine.

## Add experience

Add an entry to `experiences` in [`src/data/experience.ts`](../src/data/experience.ts). Every entry requires `id`, `organization`, `role`, `type`, and `startDate`. Entries render by default; set `published: false` to hide one. `type` is `work`, `volunteer`, or `project`. Rendered entries sort by `startDate`, newest first, so file order does not control the display order.

## Add education

Add an entry to `educationItems` in [`src/data/education.ts`](../src/data/education.ts). Education entries have no `published` flag, so every entry renders. The one exception is the reserved `stay-tuned` id, which `listEducationItems()` always filters out.

## Update skills

Edit [`src/data/skills.ts`](../src/data/skills.ts). `featuredSkills` is the short primary-stack chip list at the top of the skills section and appears only on the website. `domainKnowledge` renders as the accent chip list directly beneath it, and `skillCategories` renders as the badge card grid below. `domainKnowledge` and `skillCategories` also sync to the GitHub profile README, into the `skills:domain-knowledge` and `skills:badges` marker blocks:

```bash
bun run sync:readme-skills
```

Commit both the data file and the updated root [`README.md`](../README.md). Verify synchronization before you push:

```bash
bun run check:readme-skills
```

## Change the section order

[`src/app/page.tsx`](../src/app/page.tsx) defines the homepage section sequence. Keep [`src/data/navigation.ts`](../src/data/navigation.ts) in the same order. See [page composition](ARCHITECTURE.md#page-composition) for the current order.

## Homepage search and sharing

Homepage canonical, Open Graph, Twitter, and alternate text links live in [`src/app/page.tsx`](../src/app/page.tsx). Person JSON-LD reads the existing hero and footer data. Keep these homepage-specific values out of the root layout so future pages do not inherit the homepage canonical.

The shared preview is [`public/assets/og/home.jpg`](../public/assets/og/home.jpg), a 1200×630 JPEG. It was composed with Painter from the existing `public/assets/img/profile.jpg` portrait and resized/compressed with Sharp (JPEG quality 88, mozjpeg). Its text is baked into the image; regenerate it when the name or positioning changes, and keep its metadata dimensions and alt text in sync.

[`src/app/sitemap.ts`](../src/app/sitemap.ts) lists the homepage, `/projects`, and one URL per published project. Add note URLs when those pages exist; do not add section anchors, API endpoints, or synthetic modification dates.

[`src/app/robots.ts`](../src/app/robots.ts) allows ordinary search crawlers and the named AI search/user-requested agents, excludes `/api/` in both groups, and opts out of GPTBot, ClaudeBot, Google-Extended, and CCBot. This is an advisory crawler preference, not authentication or a guarantee against training use. The resume gate remains responsible for access control.

## Change colors

Update semantic custom properties in the `:root` and `[data-theme="dark"]` blocks of [`src/app/globals.css`](../src/app/globals.css):

```css
:root {
  --primary: #70cbff;
  --secondary: #f1f5f9;
}

[data-theme="dark"] {
  --primary: #70cbff;
  --secondary: #1e293b;
}
```

The `@theme inline` block maps these semantic values to Tailwind utilities such as `bg-primary` and `text-secondary`. Do not replace those mappings with fixed color values.
