import { TemplateDefinition } from './types';

export const kotlinTemplates: Record<string, TemplateDefinition> = {
  kotlin: {
    name: 'Kotlin',
    description: 'Kotlin programming language',
    category: 'Kotlin',
    content: {
      setup: [
        'Package management: Gradle or Maven',
        'Gradle: `./gradlew build`',
        'Maven: `mvn install`',
        'Add dependency: Edit build.gradle.kts or pom.xml'
      ],
      codeStyle: [
        'Follow Kotlin coding conventions',
        'Use data classes for simple data holders',
        'Leverage null safety features',
        'Use extension functions appropriately',
        'Prefer immutability (val over var)'
      ],
      testing: [
        'Run tests: `./gradlew test` or `mvn test`',
        'Use JUnit 5 for testing',
        'Consider Kotest for Kotlin-specific features'
      ],
      buildDeploy: [
        'Build: `./gradlew build` or `mvn clean package`',
        'Build JAR: `./gradlew jar`'
      ]
    }
  },

  ktor: {
    name: 'Ktor',
    description: 'Ktor Kotlin web framework',
    category: 'Kotlin',
    content: {
      setup: [
        'Install dependencies: `./gradlew build`',
        'Run dev server: `./gradlew run`',
        'Hot reload: Use auto-reload feature in application.conf'
      ],
      codeStyle: [
        'Use routing DSL for defining endpoints',
        'Leverage Kotlin coroutines for async operations',
        'Install features/plugins in Application module',
        'Use content negotiation for JSON serialization',
        'Implement authentication with Ktor Auth plugin'
      ],
      testing: [
        'Use Ktor test engine: `testApplication { }`',
        'Run tests: `./gradlew test`',
        'Test with TestApplicationEngine for integration tests'
      ],
      custom: [{
        title: 'Ktor Features',
        items: [
          'Built on Kotlin coroutines for async by default',
          'Lightweight and unopinionated',
          'Plugin-based architecture',
          'Support for multiple engines (Netty, Jetty, CIO)'
        ]
      }]
    }
  },
};
