import type { ProjectCaseStudy as ProjectCaseStudyData } from '@/data/projects';

interface ProjectCaseStudyViewProps {
  caseStudy: ProjectCaseStudyData;
}

function CaseStudySection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="font-montserrat text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </h2>
      {children}
    </section>
  );
}

function Paragraphs({ body }: { body: string }) {
  return (
    <>
      {body
        .split(/\n\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index} className="leading-relaxed text-pretty text-muted-foreground">
            {paragraph}
          </p>
        ))}
    </>
  );
}

/**
 * Renders the full case study for a project: problem → sections → outcome.
 * Body strings may contain multiple paragraphs separated by blank lines.
 */
export function ProjectCaseStudyView({ caseStudy }: ProjectCaseStudyViewProps) {
  return (
    <div className="space-y-10">
      <CaseStudySection label="The problem">
        <Paragraphs body={caseStudy.problem} />
      </CaseStudySection>

      {caseStudy.sections.map((section, index) => (
        <section key={index} className="space-y-4">
          <h2 className="font-montserrat text-2xl font-extrabold tracking-tight text-foreground">
            {section.heading}
          </h2>
          <Paragraphs body={section.body} />
        </section>
      ))}

      <CaseStudySection label="The outcome">
        <Paragraphs body={caseStudy.outcome} />
      </CaseStudySection>
    </div>
  );
}
