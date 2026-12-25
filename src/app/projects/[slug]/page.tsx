import { ArrowLeft, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BrandIcon from '@/components/BrandIcon';
import { brandIcons } from '@/components/brandIcons';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { ProjectCaseStudyView } from '@/components/ProjectCaseStudyView';
import { ProjectMetrics } from '@/components/ProjectMetrics';
import { ProjectTechStack } from '@/components/ProjectTechStack';
import { heroContent } from '@/data/hero';
import { listPublishedProjects } from '@/data/projects';
import { SITE_URL } from '@/lib/metadata';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const socialImage = {
  url: '/assets/og/home.jpg',
  width: 1200,
  height: 630,
  alt: 'Steven Nguyen — Software Engineer. Infrastructure to interface. xosnos.com',
};

export function generateStaticParams() {
  return listPublishedProjects().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = listPublishedProjects().find((item) => item.id === slug);

  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.id}`;
  const title = `${project.title} | Steven Nguyen`;

  return {
    title,
    description: project.subtitle,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      siteName: heroContent.name,
      url,
      title,
      description: project.subtitle,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.subtitle,
      images: [socialImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = listPublishedProjects().find((item) => item.id === slug);

  if (!project) notFound();

  const buttonClasses =
    'px-8 py-4 rounded-full font-montserrat font-bold uppercase text-sm tracking-widest transition-all duration-300 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none';

  return (
    <div id="page-top" className="min-h-screen">
      <Navigation />
      <main id="main-content" className="pt-[var(--nav-height)] lg:pt-0">
        <article className="bg-background py-14 px-4 md:py-24 md:px-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[35%] h-[35%] bg-accent/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10 space-y-10 md:space-y-12">
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-2 text-sm font-montserrat font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              All projects
            </Link>

            <header className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-border shadow-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={900}
                  height={650}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="w-full h-auto object-cover"
                  preload
                />
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-montserrat font-extrabold tracking-tighter text-foreground text-balance">
                  {project.title}
                </h1>
                <p className="text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
                  {project.subtitle}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClasses} bg-accent text-accent-foreground hover:brightness-110 shadow-lg shadow-accent/20`}
                  >
                    Launch App
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClasses} bg-muted text-foreground hover:bg-border`}
                  >
                    Source Code
                    <BrandIcon icon={brandIcons.github} title="" className="w-4 h-4" />
                  </a>
                )}
              </div>
            </header>

            {project.caseStudy?.metrics ? (
              <ProjectMetrics metrics={project.caseStudy.metrics} />
            ) : null}

            <div className="space-y-10 md:space-y-12">
              <section className="space-y-4">
                <h2 className="font-montserrat text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Overview
                </h2>
                <p className="leading-relaxed text-pretty text-muted-foreground">
                  {project.description}
                </p>
              </section>

              <ProjectTechStack project={project} />

              {project.caseStudy ? (
                <ProjectCaseStudyView caseStudy={project.caseStudy} />
              ) : null}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
