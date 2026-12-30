import type { ProjectMetric } from '@/data/projects';

interface ProjectMetricsProps {
  metrics: readonly ProjectMetric[];
}

/** Metric cards shown on a project's case-study page: label above, value below. */
export function ProjectMetrics({ metrics }: ProjectMetricsProps) {
  if (metrics.length === 0) return null;

  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-2xl border border-border bg-card px-5 py-6 text-center"
        >
          <dt className="font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {metric.label}
          </dt>
          <dd className="mt-2 font-display text-2xl font-extrabold tracking-tight text-foreground tabular-nums md:text-3xl">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
