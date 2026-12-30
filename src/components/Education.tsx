'use client';

import { Award, BookOpen, Users, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useCallback, useId, useRef, useState } from 'react';
import { MediaCard } from '@/components/MediaCard';
import { type EducationItem, listEducationItems } from '@/data/education';
import { useDialog } from '@/hooks/useDialog';
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/animations';

const items = listEducationItems();

const Education = () => {
  const [selectedItem, setSelectedItem] = useState<EducationItem | null>(null);
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeModal = useCallback(() => setSelectedItem(null), []);
  useDialog(selectedItem !== null, closeModal, dialogRef);

  return (
    <section
      id="education"
      className="bg-background py-16 px-4 md:py-24 md:px-12 relative overflow-hidden"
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
            Where I <span className="text-accent-ink">studied</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md leading-relaxed text-pretty">
            I studied computer science and engineering, with a focus on human-centered
            design and software quality.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8"
        >
          {items.map((item) => (
            <motion.div key={item.id} variants={fadeInUp}>
              <MediaCard
                image={item.image}
                imageAlt={item.name}
                title={item.shortName}
                subtitle={item.degree ?? item.name}
                tags={[item.level]}
                surface="card"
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
              <div className="flex justify-end p-3 md:p-6">
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close education details"
                  className="p-3 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 pb-10 md:px-16 md:pb-20">
                <div className="flex flex-col items-start gap-8 md:flex-row md:gap-12">
                  <div className="md:w-3/5 space-y-12 min-w-0">
                    <div className="space-y-4">
                      <h2
                        id={titleId}
                        className="text-3xl font-display font-extrabold tracking-[-0.03em] text-balance text-foreground md:text-5xl"
                      >
                        {selectedItem.name}
                      </h2>
                      {selectedItem.degree && (
                        <div className="space-y-1 text-muted-foreground">
                          <p className="font-medium">{selectedItem.degree}</p>
                          {selectedItem.status && <p>{selectedItem.status}</p>}
                        </div>
                      )}
                    </div>

                    <div className="space-y-10">
                      {selectedItem.courses && (
                        <div className="space-y-4">
                          <h3 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                            <BookOpen
                              className="w-5 h-5 text-accent"
                              aria-hidden="true"
                            />
                            Relevant Courses
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-foreground">
                            {selectedItem.courses.map((course, index) => (
                              <div key={index} className="flex gap-2 text-base">
                                <span className="text-accent" aria-hidden="true">
                                  &#8226;
                                </span>
                                {course}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedItem.activities && (
                        <div className="space-y-4">
                          <h3 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                            <Users className="w-5 h-5 text-accent" aria-hidden="true" />
                            Activities
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-foreground">
                            {selectedItem.activities.map((activity, index) => (
                              <div key={index} className="flex gap-2 text-base">
                                <span className="text-accent" aria-hidden="true">
                                  &#8226;
                                </span>
                                {activity}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedItem.awards && (
                        <div className="space-y-4">
                          <h3 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                            <Award className="w-5 h-5 text-accent" aria-hidden="true" />
                            Awards
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-foreground">
                            {selectedItem.awards.map((award, index) => (
                              <div key={index} className="flex gap-2 text-base">
                                <span className="text-accent" aria-hidden="true">
                                  &#8226;
                                </span>
                                {award}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="md:w-2/5 w-full">
                    <div className="rounded-2xl overflow-hidden border border-border shadow-2xl sticky top-24">
                      <Image
                        src={selectedItem.image}
                        alt={selectedItem.name}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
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

export default Education;
