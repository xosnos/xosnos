'use client';

import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useId, useRef, useState } from 'react';
import BrandIcon from '@/components/BrandIcon';
import { brandIcons } from '@/components/brandIcons';
import { MediaCard } from '@/components/MediaCard';
import type { ProjectSummary } from '@/data/projects';
import { useDialog } from '@/hooks/useDialog';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';

interface ProjectsProps {
  projects: ProjectSummary[];
}

const modalButtonClasses =
  'px-8 py-4 rounded-full font-display font-bold uppercase text-sm tracking-widest transition-all duration-200 ease-out flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none';

const Projects = ({ projects }: ProjectsProps) => {
  const [selectedItem, setSelectedItem] = useState<ProjectSummary | null>(null);
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeModal = useCallback(() => setSelectedItem(null), []);
  useDialog(selectedItem !== null, closeModal, dialogRef);
  const overviewTags = selectedItem?.overviewTags ?? [];

  return (
    <section
      id="projects"
      className="bg-surface-tint border-t border-border/60 py-16 px-4 md:py-24 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-border/80 pt-6 mb-10 md:pt-8 md:mb-16 md:gap-6"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-[3px] w-16 bg-accent"
          />
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-[-0.03em] text-foreground text-balance">
            Portfolio <span className="text-accent-ink">Highlights</span>
          </h2>
          <div className="max-w-md space-y-4">
            <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
              Apps and tools I&apos;ve built over the years, from a simple Spotify
              playlist builder to an AI career agent.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-display font-bold uppercase tracking-widest text-accent-ink hover:opacity-80 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              View all projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 lg:gap-12"
        >
          {projects.map((item) => (
            <motion.div key={item.id} variants={fadeInUp}>
              <MediaCard
                image={item.image}
                imageAlt={item.title}
                title={item.title}
                subtitle={item.subtitle}
                tags={item.coverTags}
                onClick={() => setSelectedItem(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="presentation"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="safe-area-overlay modal-overlay fixed inset-0 z-60 flex items-center justify-center"
            onClick={closeModal}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 20 }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                ease: 'easeOut',
              }}
              className="relative max-h-full w-full max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex justify-end bg-background/80 p-3 backdrop-blur-md md:p-6">
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close project details"
                  className="p-3 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 pb-10 md:px-16 md:pb-20">
                <div className="flex flex-col gap-8 md:flex-row md:gap-12">
                  <div className="md:w-3/5 space-y-8 min-w-0">
                    <h2
                      id={titleId}
                      className="text-3xl font-display font-extrabold tracking-[-0.03em] text-balance text-foreground md:text-5xl"
                    >
                      {selectedItem.title}
                    </h2>

                    <p className="text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
                      {selectedItem.description}
                    </p>

                    {overviewTags.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {overviewTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm font-medium border border-border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      {selectedItem.hasCaseStudy && (
                        <Link
                          href={`/projects/${selectedItem.id}`}
                          onClick={closeModal}
                          className={`${modalButtonClasses} bg-muted text-foreground hover:bg-border`}
                        >
                          Read the case study
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                      {selectedItem.demoUrl && (
                        <a
                          href={selectedItem.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${modalButtonClasses} bg-accent text-accent-foreground hover:brightness-105 shadow-sm hover:shadow-md`}
                        >
                          Launch App
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {selectedItem.repoUrl && (
                        <a
                          href={selectedItem.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${modalButtonClasses} bg-muted text-foreground hover:bg-border`}
                        >
                          Source Code
                          <BrandIcon
                            icon={brandIcons.github}
                            title=""
                            className="w-4 h-4"
                          />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="md:w-2/5">
                    <div className="rounded-2xl overflow-hidden border border-border shadow-2xl sticky top-24">
                      <Image
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
