import { TemplateDefinition } from './types';

export const toolsTemplates: Record<string, TemplateDefinition> = {
  // Build Tools
  vite: {
    name: 'Vite',
    description: 'Vite build tool',
    category: 'Build Tools',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Dev: `npm run dev`'
      ],
      codeStyle: [
        'Configure in `vite.config.js` or `vite.config.ts`',
        'Use environment variables with `VITE_` prefix'
      ],
      buildDeploy: [
        'Build: `npm run build`',
        'Preview: `npm run preview`'
      ]
    }
  },

  webpack: {
    name: 'Webpack',
    description: 'Webpack module bundler',
    category: 'Build Tools',
    content: {
      codeStyle: [
        'Configure in `webpack.config.js`',
        'Use different configs for dev/production',
        'Optimize bundle size with code splitting'
      ],
      buildDeploy: [
        'Dev: `npm run dev`',
        'Build: `npm run build`'
      ]
    }
  },

  gradle: {
    name: 'Gradle',
    description: 'Gradle build tool',
    category: 'Build Tools',
    content: {
      setup: [
        'Initialize project: `gradle init`',
        'Build project: `./gradlew build`',
        'Clean build: `./gradlew clean build`'
      ],
      codeStyle: [
        'Use Kotlin DSL (build.gradle.kts) for type safety',
        'Organize dependencies by configuration (implementation, testImplementation)',
        'Use version catalogs for dependency management',
        'Define custom tasks in build scripts'
      ],
      testing: [
        'Run tests: `./gradlew test`',
        'Run specific test: `./gradlew test --tests ClassName`'
      ],
      buildDeploy: [
        'Build JAR: `./gradlew jar`',
        'Build fat JAR: `./gradlew shadowJar` (with shadow plugin)',
        'Generate wrapper: `gradle wrapper`'
      ]
    }
  },

  // Testing
  jest: {
    name: 'Jest',
    description: 'Jest testing framework',
    category: 'Testing',
    content: {
      testing: [
        'Test files: `*.test.js` or `*.spec.js`',
        'Run all tests: `npm test` or `jest`',
        'Run with coverage: `jest --coverage`',
        'Watch mode: `jest --watch`',
        'Write descriptive test names',
        'Aim for high test coverage'
      ]
    }
  },

  vitest: {
    name: 'Vitest',
    description: 'Vitest testing framework',
    category: 'Testing',
    content: {
      testing: [
        'Run tests: `npm run test` or `vitest`',
        'Watch mode: `vitest --watch`',
        'UI mode: `vitest --ui`',
        'Coverage: `vitest --coverage`',
        'Compatible with Jest API'
      ]
    }
  },

  testcontainers: {
    name: 'Testcontainers',
    description: 'Testcontainers for integration testing',
    category: 'Testing',
    content: {
      setup: [
        'Add Testcontainers dependency to build.gradle or pom.xml',
        'Requires Docker running locally'
      ],
      testing: [
        'Use for integration tests with real databases/services',
        'Containers automatically started and stopped during tests',
        'Support for PostgreSQL, MySQL, MongoDB, Redis, Kafka, etc.',
        'Run tests: `./gradlew test` or `mvn test`'
      ],
      codeStyle: [
        'Use @Container annotation for container lifecycle',
        'Use @Testcontainers on test class',
        'Reuse containers across tests when possible for speed',
        'Clean up resources in @AfterAll or @AfterEach'
      ]
    }
  },

  // Databases
  postgresql: {
    name: 'PostgreSQL',
    description: 'PostgreSQL database',
    category: 'Databases',
    content: {
      codeStyle: [
        'Use parameterized queries to prevent SQL injection',
        'Create indexes for frequently queried columns',
        'Use transactions for multi-step operations',
        'Keep schema in version control',
        'Connection string in environment variables'
      ],
      custom: [{
        title: 'Database Management',
        items: [
          'Run migrations before deploying',
          'Backup database regularly',
          'Monitor query performance'
        ]
      }]
    }
  },

  mongodb: {
    name: 'MongoDB',
    description: 'MongoDB database',
    category: 'Databases',
    content: {
      codeStyle: [
        'Use Mongoose for schema validation',
        'Create indexes for query optimization',
        'Use aggregation pipeline for complex queries',
        'Validate data before insertion',
        'Connection string in environment variables',
        'Use transactions for multi-document operations'
      ]
    }
  },

  redis: {
    name: 'Redis',
    description: 'Redis cache',
    category: 'Databases',
    content: {
      codeStyle: [
        'Use for caching frequently accessed data',
        'Set appropriate TTL for cached items',
        'Use Redis data structures appropriately (strings, hashes, sets, etc.)',
        'Connection configuration in environment variables',
        'Monitor memory usage'
      ]
    }
  },

  // Package Managers
  npm: {
    name: 'npm',
    description: 'npm package manager',
    category: 'Package Managers',
    content: {
      setup: [
        'Install dependencies: `npm install`',
        'Add dependency: `npm install <package>`',
        'Add dev dependency: `npm install -D <package>`'
      ],
      custom: [{
        title: 'Package Management',
        items: [
          'Update packages: `npm update`',
          'Audit security: `npm audit`',
          'Use package-lock.json for consistent installs'
        ]
      }]
    }
  },

  pnpm: {
    name: 'pnpm',
    description: 'pnpm package manager',
    category: 'Package Managers',
    content: {
      setup: [
        'Install dependencies: `pnpm install`',
        'Add dependency: `pnpm add <package>`',
        'Add dev dependency: `pnpm add -D <package>`'
      ],
      custom: [{
        title: 'Package Management',
        items: [
          'Update packages: `pnpm update`',
          'Workspace support: configure in pnpm-workspace.yaml',
          'Efficient disk space usage with content-addressable storage'
        ]
      }]
    }
  },

  yarn: {
    name: 'Yarn',
    description: 'Yarn package manager',
    category: 'Package Managers',
    content: {
      setup: [
        'Install dependencies: `yarn install`',
        'Add dependency: `yarn add <package>`',
        'Add dev dependency: `yarn add -D <package>`'
      ],
      custom: [{
        title: 'Package Management',
        items: [
          'Update packages: `yarn upgrade`',
          'Workspace support in monorepos',
          'Use yarn.lock for consistent installs'
        ]
      }]
    }
  },

  // DevOps
  docker: {
    name: 'Docker',
    description: 'Docker containerization',
    category: 'DevOps',
    content: {
      buildDeploy: [
        'Build image: `docker build -t <image-name> .`',
        'Run container: `docker run -p <port>:<port> <image-name>`',
        'Compose up: `docker-compose up`',
        'Compose down: `docker-compose down`'
      ],
      custom: [{
        title: 'Docker Configuration',
        items: [
          'Dockerfile location: root directory',
          'Use docker-compose for multi-container setups',
          'Use .dockerignore to exclude unnecessary files'
        ]
      }]
    }
  },

  // CI/CD
  'github-actions': {
    name: 'GitHub Actions',
    description: 'GitHub Actions CI/CD',
    category: 'CI/CD',
    content: {
      custom: [{
        title: 'CI/CD Configuration',
        items: [
          'Workflows location: `.github/workflows/`',
          'Run tests on pull requests',
          'Automate builds and deployments',
          'Use caching to speed up workflows',
          'Store secrets in GitHub repository settings'
        ]
      }]
    }
  },

  // Code Quality
  eslint: {
    name: 'ESLint',
    description: 'ESLint JavaScript linter',
    category: 'Code Quality',
    content: {
      codeStyle: [
        'Config file: `.eslintrc.js` or `eslint.config.js`',
        'Run linting: `npm run lint` or `eslint .`',
        'Fix auto-fixable issues: `eslint --fix .`',
        'Integrate with editor for real-time feedback'
      ],
      testing: [
        'Run before commits with husky/lint-staged'
      ]
    }
  },

  prettier: {
    name: 'Prettier',
    description: 'Prettier code formatter',
    category: 'Code Quality',
    content: {
      codeStyle: [
        'Config file: `.prettierrc` or `prettier.config.js`',
        'Format code: `prettier --write .`',
        'Check formatting: `prettier --check .`',
        'Integrate with ESLint using eslint-config-prettier',
        'Run before commits with husky/lint-staged'
      ]
    }
  },

  // Monorepo
  turborepo: {
    name: 'Turborepo',
    description: 'Turborepo monorepo tool',
    category: 'Monorepo',
    content: {
      setup: [
        'Run tasks: `turbo run <task>`',
        'Run for specific package: `turbo run <task> --filter=<package>`'
      ],
      custom: [{
        title: 'Monorepo Configuration',
        items: [
          'Configuration: `turbo.json`',
          'Uses caching for fast incremental builds',
          'Pipeline configuration defines task dependencies',
          'Workspace packages defined in root package.json'
        ]
      }]
    }
  },

  nx: {
    name: 'Nx',
    description: 'Nx monorepo tool',
    category: 'Monorepo',
    content: {
      custom: [{
        title: 'Monorepo Configuration',
        items: [
          'Configuration: `nx.json` and workspace.json',
          'Run tasks: `nx <target> <project>`',
          'Run affected: `nx affected:<target>`',
          'Generate code: `nx generate <generator>`',
          'Dependency graph: `nx graph`'
        ]
      }]
    }
  },
};
