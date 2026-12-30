import Image from 'next/image';

interface MediaCardProps {
  image: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  tags?: readonly string[];
  surface?: 'canvas' | 'card';
  onClick: () => void;
}

/** Clickable card shared by Projects and Education: media on top, title, subtitle, and tags below. */
export function MediaCard({
  image,
  imageAlt,
  title,
  subtitle,
  tags = [],
  surface = 'canvas',
  onClick,
}: MediaCardProps) {
  const surfaceClass = surface === 'card' ? 'bg-card' : 'bg-background';

  return (
    <button
      type="button"
      className={`group block h-full w-full cursor-pointer rounded-2xl border border-border/80 ${surfaceClass} p-2.5 text-left text-foreground transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:border-accent/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
      onClick={onClick}
    >
      <span className="relative block aspect-16/10 overflow-hidden rounded-[10px] bg-background">
        <Image
          src={image}
          alt={imageAlt}
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading="lazy"
        />
      </span>
      <span className="grid gap-3 px-3.5 pt-5 pb-3.5">
        <h3 className="font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-balance group-hover:text-accent-ink transition-colors">
          {title}
        </h3>
        {subtitle ? (
          <span className="line-clamp-2 leading-relaxed text-muted-foreground">
            {subtitle}
          </span>
        ) : null}
        {tags.length > 0 ? (
          <span className="flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-surface-tint border border-accent/25 px-2.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-accent-ink"
              >
                {tag}
              </span>
            ))}
          </span>
        ) : null}
      </span>
    </button>
  );
}
