import { describe, expect, test } from 'bun:test';
import { listPublishedProjects } from '@/data/projects';
import { buildLlmsFullTxt, buildLlmsTxt } from './llms';
import { SITE_URL } from './metadata';

describe('buildLlmsTxt', () => {
  const llmsTxt = buildLlmsTxt();

  test('follows the llmstxt.org format', () => {
    expect(llmsTxt.startsWith('# Steven Nguyen\n\n> ')).toBe(true);
  });

  test('links every published project to its demo, repo, or detail page', () => {
    for (const project of listPublishedProjects()) {
      const href =
        project.demoUrl ?? project.repoUrl ?? `${SITE_URL}/projects/${project.id}`;
      expect(llmsTxt).toContain(`[${project.title}](${href})`);
    }
  });

  test('advertises the full profile and contact channels without exposing the resume PDF', () => {
    expect(llmsTxt).toContain('https://www.xosnos.com/llms-full.txt');
    expect(llmsTxt).toContain('mailto:steven@xosnos.com');
    expect(llmsTxt).toContain('https://github.com/xosnos/');
    expect(llmsTxt).toContain('https://www.linkedin.com/in/xosnos/');
    expect(llmsTxt).not.toMatch(/\.pdf/i);
  });
});

describe('buildLlmsFullTxt', () => {
  test('inlines the full profile under the same H1', () => {
    const full = buildLlmsFullTxt();
    expect(full.startsWith('# Steven Nguyen\n\n> ')).toBe(true);
    expect(full).toContain('## Experience');
    expect(full).toContain('## Education');
  });
});
