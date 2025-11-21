import { TemplateDefinition } from './types';

export const mobileTemplates: Record<string, TemplateDefinition> = {
  flutter: {
    name: 'Flutter',
    description: 'Flutter mobile framework',
    category: 'Mobile',
    content: {
      setup: [
        'Get dependencies: `flutter pub get`',
        'Run app: `flutter run`'
      ],
      codeStyle: [
        'Format code: `flutter format .`',
        'Analyze code: `flutter analyze`',
        'Follow Flutter style guide'
      ],
      testing: [
        'Run tests: `flutter test`'
      ],
      buildDeploy: [
        'Build: `flutter build <platform>`'
      ]
    }
  },
};
