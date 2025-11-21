import { TemplateDefinition } from './types';

export const goTemplates: Record<string, TemplateDefinition> = {
  go: {
    name: 'Go',
    description: 'Go programming language',
    category: 'Go',
    content: {
      setup: [
        'Package management: Go modules (built-in)',
        'Initialize module: `go mod init <module-name>`',
        'Install dependencies: `go mod download`',
        'Add dependency: `go get <package>`',
        'Tidy dependencies: `go mod tidy`'
      ],
      codeStyle: [
        'Follow effective Go guidelines',
        'Run `go fmt` before committing',
        'Use `go vet` to catch common mistakes',
        'Handle all errors explicitly'
      ],
      testing: [
        'Run tests: `go test ./...`',
        'Run tests with coverage: `go test -cover ./...`',
        'Write table-driven tests'
      ],
      buildDeploy: [
        'Build: `go build`',
        'Build for specific platform: `GOOS=linux GOARCH=amd64 go build`'
      ]
    }
  },
};
