import { listOverviewTags, type ProjectItem } from '@/data/projects';

interface ProjectTechStackProps {
  project: ProjectItem;
}

/** Full overview tag list (cover tags + tags) for a project's case-study page. */
export function ProjectTechStack({ project }: ProjectTechStackProps) {
  const tags = listOverviewTags(project);
  if (tags.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="font-montserrat text-xs font-bold uppercase tracking-widest text-muted-foreground">
        Tech stack
      </h2>
      <ul className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <li
            key={tag}
            className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm font-medium border border-border"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
