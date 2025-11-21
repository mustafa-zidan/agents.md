import { TemplateDefinition } from './types';

export const javaTemplates: Record<string, TemplateDefinition> = {
  java: {
    name: 'Java',
    description: 'Java programming language',
    category: 'Java',
    content: {
      setup: [
        'Package management: Maven or Gradle',
        'Maven: `mvn install`',
        'Gradle: `./gradlew build`',
        'Add dependency: Edit pom.xml (Maven) or build.gradle (Gradle)'
      ],
      codeStyle: [
        'Follow Java naming conventions',
        'Use meaningful package names',
        'Write Javadoc for public APIs',
        'Prefer composition over inheritance'
      ],
      testing: [
        'Run tests: `./gradlew test` or `mvn test`'
      ],
      buildDeploy: [
        'Build: `./gradlew build` or `mvn clean install`'
      ]
    }
  },
};
