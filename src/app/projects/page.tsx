import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { ProjectCard } from '@/components/ProjectCard';
import { heroContent } from '@/data/hero';
import { listPublishedProjects } from '@/data/projects';
import { SITE_URL } from '@/lib/metadata';

const projectsUrl = `${SITE_URL}/projects`;
/** Cards in the first row of the three-column grid. */
const FIRST_ROW_COUNT = 3;
const socialImage = {
  url: '/assets/og/home.jpg',
  width: 1200,
  height: 630,
  alt: 'Steven Nguyen — Software Engineer. Infrastructure to interface. xosnos.com',
};

export const metadata: Metadata = {
  title: 'Projects | Steven Nguyen',
  description:
    'Apps and tools Steven Nguyen has built, from an AI-native career platform to a Spotify playlist builder.',
  alternates: {
    canonical: projectsUrl,
  },
  openGraph: {
    type: 'website',
    siteName: heroContent.name,
    url: projectsUrl,
    title: 'Projects | Steven Nguyen',
    description:
      'Apps and tools Steven Nguyen has built, from an AI-native career platform to a Spotify playlist builder.',
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | Steven Nguyen',
    description: 'Apps and tools Steven Nguyen has built.',
    images: [socialImage],
  },
};

export default function ProjectsIndexPage() {
  const projects = listPublishedProjects();

  return (
    <div id="page-top" className="min-h-screen">
      <Navigation />
      <main id="main-content" className="pt-[var(--nav-height)] lg:pt-0">
        <section className="bg-surface-tint py-16 px-4 md:py-24 md:px-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10 space-y-10 md:space-y-16">
            <div className="relative flex flex-col gap-4 border-t border-border/80 pt-6 md:pt-8 md:gap-6">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[3px] w-16 bg-accent"
              />
              <div className="space-y-3 md:space-y-4">
                <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-[-0.03em] text-foreground text-balance">
                  Projects<span className="text-accent-ink">.</span>
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed text-pretty">
                  Apps and tools I&apos;ve built.
                </p>
              </div>
              <Link
                href="/#projects"
                className="inline-flex w-fit items-center gap-2 text-sm font-display font-bold uppercase tracking-widest text-accent-ink hover:opacity-80 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to home
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  imageLoading={index < FIRST_ROW_COUNT ? 'eager' : 'lazy'}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
