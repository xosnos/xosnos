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
        <section className="bg-background py-14 px-4 md:py-24 md:px-12 relative overflow-hidden">
          <div className="absolute top-[20%] right-0 w-[40%] h-[40%] bg-accent/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10 space-y-10 md:space-y-16">
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="space-y-3 md:space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent text-accent-foreground border border-accent text-xs font-montserrat font-extrabold uppercase tracking-widest shadow-[0_0_16px_-2px_rgba(112,203,255,0.45)]">
                  Projects
                </div>
                <h1 className="text-4xl md:text-6xl font-montserrat font-extrabold tracking-tighter text-foreground text-balance">
                  Projects
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed text-pretty">
                  Apps and tools I&apos;ve built.
                </p>
              </div>
              <Link
                href="/#projects"
                className="inline-flex w-fit items-center gap-2 text-sm font-montserrat font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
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
