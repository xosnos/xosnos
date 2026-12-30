import {
  domainKnowledge,
  listFeaturedSkills,
  listSkillCategories,
  localBadgeSrc,
} from '@/data/skills';

const featuredSkills = listFeaturedSkills();
const skillCategories = listSkillCategories();

function SkillBadge({ src, alt }: { src: string; alt: string }) {
  // Shield badges are variable-width SVGs (self-hosted in public/). next/image sets both
  // attributes, then CSS height alone trips its aspect-ratio warning.
  return (
    // biome-ignore lint/performance/noImgElement: variable-width SVG badges
    <img
      src={src}
      alt={alt}
      height={32}
      loading="lazy"
      decoding="async"
      className="h-8 w-auto relative z-10 rounded shadow-sm opacity-80 group-hover/badge:opacity-100 transition-all duration-300"
    />
  );
}

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-surface-tint py-16 px-4 md:py-24 md:px-12 relative overflow-hidden border-y border-border/60"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-10 md:space-y-16">
        <div className="space-y-5 md:space-y-8">
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-border/80 pt-6 md:pt-8 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-[3px] w-16 bg-accent"
            />
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-[-0.03em] text-foreground text-balance">
              Stack and tools <span className="text-accent-ink">I ship with</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed text-pretty">
              My primary languages, frameworks, and platforms first, then the full stack.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2">
            {featuredSkills.map((skill) => (
              <li
                key={skill}
                className="px-3 py-1.5 rounded-full bg-background border border-border text-sm font-sans font-semibold text-foreground hover:border-accent-ink/40 transition-colors duration-200 cursor-default"
              >
                {skill}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2">
            {domainKnowledge.map((domain) => (
              <li
                key={domain}
                className="px-3 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-xs font-sans font-semibold uppercase tracking-wider text-accent-ink hover:bg-accent/25 transition-colors duration-200 cursor-default"
              >
                {domain}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group rounded-2xl border border-border/80 bg-background p-4 transition-[box-shadow,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md md:rounded-3xl md:p-8"
            >
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-xl font-display font-bold text-foreground">
                  {category.emoji} {category.title}
                </h3>

                <ul className="flex flex-wrap gap-2 pt-2">
                  {category.badges.map((badge) => (
                    <li
                      key={badge.alt}
                      className="relative group/badge transition-transform duration-200 ease-out hover:scale-105"
                    >
                      <SkillBadge src={localBadgeSrc(badge.alt)} alt={badge.alt} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
