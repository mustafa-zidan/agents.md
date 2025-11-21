import { Template, TEMPLATES } from '../data/templates';

export function generateAgentsMd(selectedKeys: string[]): string {
  if (selectedKeys.length === 0) {
    return '';
  }

  const selectedTemplates = selectedKeys
    .map(key => ({ key, ...TEMPLATES[key] }))
    .filter(template => template);

  const header = `# AGENTS.md

This file provides instructions and context for AI coding agents working on this project.

## Project Overview

<!-- Add your project description here -->
`;

  const setupSection = generateSection(
    'Setup Commands',
    selectedTemplates,
    'setup',
    '<!-- Add your setup commands here -->'
  );

  const codeStyleSection = generateSection(
    'Code Style & Conventions',
    selectedTemplates,
    'codeStyle',
    null
  );

  const testingSection = generateSection(
    'Testing Instructions',
    selectedTemplates,
    'testing',
    `- Run the test suite before committing changes
- Ensure all tests pass before creating a pull request
- Add tests for new functionality
- Maintain or improve code coverage`
  );

  const buildDeploySection = generateSection(
    'Build & Deployment',
    selectedTemplates,
    'buildDeploy',
    null
  );

  // Handle custom sections
  const customSections = selectedTemplates
    .flatMap(template => 
      template.content.custom?.map(section => ({
        title: section.title,
        items: section.items,
        templateName: template.name
      })) || []
    );

  const customContent = customSections.length > 0
    ? customSections
        .map(section => `### ${section.title}

${section.items.map(item => `- ${item}`).join('\n')}`)
        .join('\n\n')
    : '';

  const footer = `
## Pull Request Guidelines

- Provide clear description of changes
- Reference related issues
- Ensure CI/CD pipeline passes
- Request review from appropriate team members
- Update documentation as needed

## Additional Notes

<!-- Add any project-specific notes, conventions, or important information here -->
`;

  const sections = [
    header,
    setupSection,
    codeStyleSection,
    testingSection,
    buildDeploySection,
    customContent,
    footer
  ].filter(section => section.trim().length > 0);

  return sections.join('\n');
}

function generateSection(
  title: string,
  templates: Template[],
  key: 'setup' | 'testing' | 'codeStyle' | 'buildDeploy',
  defaultContent: string | null
): string {
  const items: string[] = [];

  templates.forEach(template => {
    const content = template.content[key];
    if (content && Array.isArray(content) && content.length > 0) {
      items.push(...content);
    }
  });

  if (items.length === 0 && !defaultContent) {
    return '';
  }

  const content = items.length > 0
    ? items.map(item => `- ${item}`).join('\n')
    : defaultContent;

  return `## ${title}

${content}
`;
}
