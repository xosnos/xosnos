interface RichTextProps {
  text: string;
  as?: 'p' | 'span';
  className?: string;
  highlightClassName?: string;
}

/** Renders `**bold**` segments from typed content files. */
export function RichText({
  text,
  as: Tag = 'span',
  className,
  highlightClassName = 'text-accent-ink font-semibold',
}: RichTextProps) {
  return (
    <Tag className={className}>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <span key={i} className={highlightClassName}>
              {part.slice(2, -2)}
            </span>
          );
        }
        return part;
      })}
    </Tag>
  );
}
