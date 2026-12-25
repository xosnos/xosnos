import Image from 'next/image';
import Link from 'next/link';
import type { ProjectItem } from '@/data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  /** Use "eager" for cards visible on page load; lazy loading those delays LCP. */
  imageLoading?: 'eager' | 'lazy';
}

/**
 * Link-based teaser card for the /projects index: mirrors the MediaCard visual
 * language (media on top, tags, title, subtitle) but navigates to the
 * project's case-study page instead of opening a modal.
 */
export function ProjectCard({ project, imageLoading = 'lazy' }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      aria-label={
        project.caseStudy
          ? `Read the ${project.title} case study`
          : `View ${project.title} details`
      }
      className="group block h-full w-full rounded-2xl bg-[color-mix(in_oklab,var(--accent)_14%,var(--card))] p-2.5 text-left text-foreground transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:bg-[color-mix(in_oklab,var(--accent)_22%,var(--card))] hover:shadow-[0_18px_40px_-20px_color-mix(in_oklab,var(--accent)_55%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="relative block aspect-16/10 overflow-hidden rounded-[10px] bg-background">
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading={imageLoading}
        />
      </span>
      <span className="grid gap-3 px-3.5 pt-5 pb-3.5">
        {project.coverTags.length > 0 ? (
          <span className="flex flex-wrap gap-1.5">
            {project.coverTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-background px-2.5 py-1 font-montserrat text-xs font-bold uppercase tracking-[0.06em]"
              >
                {tag}
              </span>
            ))}
          </span>
        ) : null}
        <span className="font-montserrat text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-balance">
          {project.title}
        </span>
        <span className="line-clamp-2 leading-relaxed text-[color-mix(in_oklab,var(--foreground)_82%,var(--accent))]">
          {project.subtitle}
        </span>
      </span>
    </Link>
  );
}
