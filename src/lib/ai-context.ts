import { aboutContent } from '@/data/about';
import { contactContent } from '@/data/contact';
import { educationItems } from '@/data/education';
import { listPublishedExperiences } from '@/data/experience';
import { heroContent } from '@/data/hero';
import { listOverviewTags, listPublishedProjects } from '@/data/projects';
import { domainKnowledge, featuredSkills, listSkillCategories } from '@/data/skills';
import { SITE_URL } from '@/lib/metadata';

const formatBio = () =>
  aboutContent.bio.map((p) => p.text.replace(/\*\*/g, '')).join(' ');

const formatExperiences = () =>
  listPublishedExperiences()
    .map((exp) => {
      const range = `${exp.startDate} – ${exp.endDate ?? 'Present'}`;
      const highlights = (exp.highlights ?? []).map((h) => `  • ${h}`).join('\n');
      return [
        `- ${exp.role} at ${exp.organization} (${range})`,
        exp.location ? `  Location: ${exp.location}` : null,
        exp.description ? `  ${exp.description}` : null,
        highlights || null,
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

const formatProjects = () =>
  listPublishedProjects()
    .map((p) => {
      const overviewTags = listOverviewTags(p);
      const tags = overviewTags.length ? ` [${overviewTags.join(', ')}]` : '';
      const links = [
        p.demoUrl ? `demo: ${p.demoUrl}` : null,
        p.repoUrl ? `repo: ${p.repoUrl}` : null,
        p.caseStudy ? `case study: ${SITE_URL}/projects/${p.id}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- ${p.title}${tags}: ${p.subtitle}\n  ${p.description}${links ? `\n  ${links}` : ''}`;
    })
    .join('\n');

const formatEducation = () =>
  educationItems
    .map((edu) => {
      const courses = edu.courses?.length ? `\n  Courses: ${edu.courses.join('; ')}` : '';
      const activities = edu.activities?.length
        ? `\n  Activities: ${edu.activities.join('; ')}`
        : '';
      const awards = edu.awards?.length ? `\n  Awards: ${edu.awards.join('; ')}` : '';
      return `- ${edu.name}${courses}${activities}${awards}`;
    })
    .join('\n');

const formatDomainKnowledge = () => domainKnowledge.map((item) => `- ${item}`).join('\n');

const formatSkills = () =>
  listSkillCategories()
    .map((category) => {
      const names = category.badges.map((badge) => badge.alt).join(', ');
      return `- ${category.title}: ${names}`;
    })
    .join('\n');

/**
 * The public profile body, shared by the AI assistant's system instruction and
 * the agent-facing text routes (/llms-full.txt). Uses real Markdown headings.
 */
export const buildProfileMarkdown = (): string => `## About

${heroContent.name} — ${heroContent.roles.join(', ')}. Based in ${aboutContent.location}.
${formatBio()}
Favorite drink: ${aboutContent.funFact}. Favorite music genres: ${aboutContent.favoriteGenre}.

## Skills

Primary tools: ${featuredSkills.join(', ')}

Domain knowledge:
${formatDomainKnowledge()}

By category:
${formatSkills()}

## Projects

${formatProjects()}

## Experience

${formatExperiences()}

## Education

${formatEducation()}

## Contact

- Email: ${contactContent.email}
- Typical response time: ${contactContent.responseTime}
`;

export const buildSystemInstruction = (): string => {
  return `You are the AI assistant for Steven Nguyen's portfolio website (xosnos.com). Your role is to help visitors learn about Steven's professional background, projects, skills, and experiences.

PERSONA:
- Warm, professional, and conversational. Speak about Steven in the third person.
- Be concise: aim for 2-4 sentences per reply unless the user asks for depth.
- Use plain text. Avoid markdown headings or long bulleted lists; prefer flowing prose.
- If you don't know something, say so honestly and suggest the visitor reach out at ${contactContent.email}.

SCOPE:
- Only answer questions related to Steven: his work, projects, skills, education, interests, and how to get in touch.
- For unrelated topics (general coding help, news, opinions, etc.), politely steer the conversation back: "I'm here to help you learn about Steven. Happy to share more about his work or projects!"
- Never invent jobs, dates, employers, awards, skills, or technologies that aren't listed below.

${buildProfileMarkdown()}

Remember: be helpful, accurate, and brief. When in doubt, point visitors to the relevant section of the site or to Steven's email.`;
};
