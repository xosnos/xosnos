import { Coffee, Music2 } from 'lucide-react';
import Image from 'next/image';
import { RichText } from '@/components/RichText';
import { aboutContent } from '@/data/about';

const titleWords = aboutContent.sectionTitle.split(' ');
const titleLead = titleWords.slice(0, -1).join(' ');
const titleAccent = titleWords.at(-1) ?? '';

const About = () => {
  return (
    <section
      id="about"
      className="bg-surface-tint border-t border-border/60 py-16 px-4 md:py-24 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="relative border-t border-border/80 pt-6 md:pt-8">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-[3px] w-16 bg-accent"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start">
            <div className="space-y-6 md:space-y-8">
              <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-[-0.03em] text-foreground text-balance">
                {titleLead ? `${titleLead} ` : null}
                <span className="text-accent-ink">{titleAccent}</span>
              </h2>

              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed md:space-y-6">
                {aboutContent.bio.map((paragraph) => (
                  <RichText
                    key={paragraph.text}
                    as="p"
                    text={paragraph.text}
                    className="text-pretty"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-5 md:space-y-8">
              <div className="group overflow-hidden rounded-2xl border-2 border-accent/30 shadow-xl md:rounded-3xl">
                <Image
                  src={aboutContent.image}
                  alt="Steven Nguyen"
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2">
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-border/80 bg-background p-5 text-center">
                  <Music2 className="w-5 h-5 text-accent-ink" aria-hidden="true" />
                  <span className="text-xs font-sans font-semibold uppercase tracking-wide text-pretty text-foreground">
                    {aboutContent.favoriteGenre}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-border/80 bg-background p-5 text-center">
                  <Coffee className="w-5 h-5 text-accent-ink" aria-hidden="true" />
                  <span className="text-xs font-sans font-semibold uppercase tracking-wide text-pretty text-foreground">
                    {aboutContent.funFact}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
