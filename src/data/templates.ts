import { javascriptTemplates } from './javascript';
import { pythonTemplates } from './python';
import { goTemplates } from './go';
import { rustTemplates } from './rust';
import { javaTemplates } from './java';
import { kotlinTemplates } from './kotlin';
import { mobileTemplates } from './mobile';
import { toolsTemplates } from './tools';

export interface Template {
  key: string;
  name: string;
  description: string;
  category: string;
  content: TemplateContent;
}

export interface TemplateContent {
  setup?: string[];
  testing?: string[];
  codeStyle?: string[];
  buildDeploy?: string[];
  custom?: { title: string; items: string[] }[];
}

// Combine all templates
export const TEMPLATES: Record<string, Omit<Template, 'key'>> = {
  ...javascriptTemplates,
  ...pythonTemplates,
  ...goTemplates,
  ...rustTemplates,
  ...javaTemplates,
  ...kotlinTemplates,
  ...mobileTemplates,
  ...toolsTemplates,
};

export function getAllTemplates(): Template[] {
  return Object.entries(TEMPLATES)
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.name.localeCompare(b.name);
    });
}

export function searchTemplates(query: string): Template[] {
  if (!query) return [];
  
  const lowerQuery = query.toLowerCase();
  return getAllTemplates().filter(template => 
    template.name.toLowerCase().includes(lowerQuery) ||
    template.description.toLowerCase().includes(lowerQuery) ||
    template.key.toLowerCase().includes(lowerQuery) ||
    template.category.toLowerCase().includes(lowerQuery)
  );
}
