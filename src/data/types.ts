export interface TemplateContent {
  setup?: string[];
  testing?: string[];
  codeStyle?: string[];
  buildDeploy?: string[];
  custom?: { title: string; items: string[] }[];
}

export interface TemplateDefinition {
  name: string;
  description: string;
  category: string;
  content: TemplateContent;
}
