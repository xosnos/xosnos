import { CalendarRange, ChevronRight, MapPin } from 'lucide-react';
import { ScrollReveal, ScrollRevealItem } from '@/components/ScrollReveal';
import { experienceContent, listPublishedExperiences } from '@/data/experience';
import { formatMonthYear } from '@/lib/dates';

const titleWords = experienceContent.sectionTitle.split(' ');
const titleLead = titleWords.slice(0, -1).join(' ');
const titleAccent = titleWords.at(-1) ?? '';

const Experience = () => {
  const items = listPublishedExperiences();

  return (
    <section
      id="experience"
      className="bg-background border-t border-border/60 py-16 px-4 md:py-24 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-border/80 pt-6 mb-10 md:pt-8 md:mb-16 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-[3px] w-16 bg-accent"
            />
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-[-0.03em] text-foreground text-balance">
              {titleLead ? `${titleLead} ` : null}
              <span className="text-accent-ink">{titleAccent}</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-md leading-relaxed text-pretty">
              {experienceContent.sectionDescription}
            </p>
          </div>
        </ScrollReveal>

        {items.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center bg-card rounded-3xl border border-border p-12">
            <p className="text-muted-foreground text-lg italic">
              No experience to show yet.
            </p>
          </div>
        ) : (
          <div className="relative space-y-5 md:space-y-8 pl-7 md:pl-12">
            <div
              aria-hidden="true"
              className="absolute left-[7px] md:left-[9px] top-6 bottom-6 w-px bg-border"
            />
            {items.map((item) => {
              const isCurrent = !item.endDate;
              return (
                <ScrollRevealItem key={item.id}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 md:-left-12 top-6 md:top-10 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full border-2 bg-background ${
                        isCurrent ? 'border-accent' : 'border-border'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isCurrent ? 'bg-accent' : 'bg-accent/55'
                        }`}
                      />
                    </span>

                    <div className="group bg-card/70 rounded-2xl border border-border/80 p-5 transition-[box-shadow,border-color,transform] duration-200 ease-out hover:shadow-md hover:border-accent/40 hover:-translate-y-0.5 md:rounded-3xl md:p-9">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 md:mb-8 md:gap-6">
                        <div className="space-y-1.5 min-w-0">
                          <h3 className="text-2xl md:text-3xl font-display font-extrabold tracking-[-0.02em] text-foreground group-hover:text-accent-ink transition-colors text-balance">
                            {item.role}
                          </h3>
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-sans text-muted-foreground">
                            <span className="font-semibold text-accent-ink">
                              {item.organization}
                            </span>
                            <span aria-hidden="true" className="text-muted-foreground/60">
                              &middot;
                            </span>
                            <span className="capitalize">{item.type}</span>
                          </p>
                        </div>

                        <div className="flex flex-col md:items-end gap-2 text-sm font-medium text-muted-foreground tabular-nums">
                          <div className="flex items-center gap-2">
                            <CalendarRange
                              className="w-4 h-4 text-accent-ink"
                              aria-hidden="true"
                            />
                            <span
                              className={
                                isCurrent ? 'font-semibold text-foreground' : undefined
                              }
                            >
                              {formatMonthYear(item.startDate)} —{' '}
                              {item.endDate ? formatMonthYear(item.endDate) : 'Present'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin
                              className="w-4 h-4 text-accent-ink"
                              aria-hidden="true"
                            />
                            <span>{item.location || 'Remote / Hybrid'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4 md:space-y-6">
                        {item.description && (
                          <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
                            {item.description}
                          </p>
                        )}

                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="flex flex-col gap-2.5 md:gap-3">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex gap-3 text-foreground text-base leading-relaxed"
                              >
                                <span
                                  className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2.5"
                                  aria-hidden="true"
                                />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.link && (
                          <div className="pt-4 border-t border-border/60">
                            <a
                              href={item.link}
                              className="group/link inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-muted-foreground hover:text-accent-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.organization === 'Terraces'
                                ? 'Product site'
                                : item.type === 'volunteer'
                                  ? 'Organization Website'
                                  : 'Company Website'}
                              <ChevronRight
                                className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform duration-300"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
