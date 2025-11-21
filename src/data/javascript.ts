import { TemplateDefinition } from './types';

export const javascriptTemplates: Record<string, TemplateDefinition> = {
  javascript: {
    name: 'JavaScript',
    description: 'JavaScript programming language',
    category: 'JavaScript',
    content: {
      setup: [
        'Package management: npm, pnpm, or yarn',
        'Install dependencies: `npm install`, `pnpm install`, or `yarn install`'
      ],
      codeStyle: [
        'Use modern ES6+ syntax',
        'Prefer const/let over var',
        'Use async/await for asynchronous operations',
        'Follow standard naming conventions (camelCase for variables/functions)',
        'Add JSDoc comments for complex functions'
      ]
    }
  },

  typescript: {
    name: 'TypeScript',
    description: 'TypeScript programming language',
    category: 'JavaScript',
    content: {
      setup: [
        'Package management: npm, pnpm, or yarn',
        'Install dependencies: `npm install`, `pnpm install`, or `yarn install`',
        'Install TypeScript: `npm install -D typescript`'
      ],
      codeStyle: [
        'Enable strict mode in tsconfig.json',
        'Define explicit types for function parameters and return values',
        'Use interfaces for object shapes',
        'Avoid `any` type unless absolutely necessary'
      ],
      testing: [
        'Run type checking before commits: `tsc --noEmit`'
      ]
    }
  },

  react: {
    name: 'React',
    description: 'React JavaScript library',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install` or `pnpm install`',
        'Start dev server: `npm run dev` or `pnpm dev`'
      ],
      codeStyle: [
        'Use functional components with hooks',
        'Keep components small and focused',
        'Use proper key props in lists',
        'Memoize expensive calculations with useMemo',
        'Use useCallback for callback functions passed to children'
      ],
      testing: [
        'Test components with React Testing Library',
        'Run tests: `npm test`'
      ]
    }
  },

  nextjs: {
    name: 'Next.js',
    description: 'Next.js React framework',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install` or `pnpm install`',
        'Dev server: `npm run dev`'
      ],
      codeStyle: [
        'Use App Router for new projects (app directory)',
        'Leverage Server Components by default',
        'Use Client Components only when needed (add "use client")',
        'Optimize images with next/image',
        'Use built-in Link component for navigation'
      ],
      buildDeploy: [
        'Build: `npm run build`',
        'Start production: `npm start`'
      ]
    }
  },

  vue: {
    name: 'Vue.js',
    description: 'Vue.js JavaScript framework',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Dev server: `npm run dev`'
      ],
      codeStyle: [
        'Use Composition API for new code',
        'Keep components small and reusable',
        'Use proper prop validation',
        'Emit events for child-to-parent communication',
        'Use computed properties for derived state'
      ],
      buildDeploy: [
        'Build: `npm run build`'
      ]
    }
  },

  angular: {
    name: 'Angular',
    description: 'Angular TypeScript framework',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Dev server: `ng serve`'
      ],
      codeStyle: [
        'Follow Angular style guide',
        'Use standalone components (Angular 14+)',
        'Implement OnPush change detection where appropriate',
        'Use services for business logic',
        'Lazy load routes when possible'
      ],
      testing: [
        'Run tests: `ng test`'
      ],
      buildDeploy: [
        'Build: `ng build`'
      ]
    }
  },

  express: {
    name: 'Express.js',
    description: 'Express.js Node.js framework',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Dev: `npm run dev` (with nodemon)',
        'Start: `npm start`'
      ],
      codeStyle: [
        'Use middleware for cross-cutting concerns',
        'Implement proper error handling middleware',
        'Use async/await for route handlers',
        'Validate input with libraries like Joi or express-validator',
        'Structure routes with Router'
      ]
    }
  },

  'react-native': {
    name: 'React Native',
    description: 'React Native mobile framework',
    category: 'JavaScript',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Start Metro: `npm start`',
        'Run on iOS: `npm run ios`',
        'Run on Android: `npm run android`'
      ],
      codeStyle: [
        'Use Expo for simplified development (if applicable)',
        'Test on real devices when possible',
        'Follow platform-specific design guidelines'
      ]
    }
  },
};
