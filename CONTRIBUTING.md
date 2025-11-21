# Contributing to AGENTS.md Generator

First off, thank you for considering contributing to AGENTS.md Generator! It's people like you that make this tool better for everyone.

## How Can I Contribute?

### Adding New Templates

The easiest way to contribute is by adding new technology templates:

1. Fork the repository
2. Navigate to the appropriate template file in `src/data/`:
   - `javascript.ts` - JavaScript/TypeScript frameworks
   - `python.ts` - Python frameworks
   - `go.ts` - Go ecosystem
   - `rust.ts` - Rust ecosystem
   - `java.ts` - Java ecosystem
   - `kotlin.ts` - Kotlin ecosystem
   - `mobile.ts` - Mobile frameworks
   - `tools.ts` - Build tools, testing, databases, etc.

3. Add your template following this structure:

```typescript
'your-template-key': {
  name: 'Display Name',
  description: 'Short description for search',
  category: 'Category Name',
  content: {
    setup: [
      'Setup command or instruction',
      'Another setup step'
    ],
    codeStyle: [
      'Code style guideline',
      'Another guideline'
    ],
    testing: [
      'Testing instruction'
    ],
    buildDeploy: [
      'Build command',
      'Deploy instruction'
    ],
    custom: [{
      title: 'Custom Section Title',
      items: [
        'Custom item 1',
        'Custom item 2'
      ]
    }]
  }
}
```

4. Submit a pull request with a clear description of what you added

### Reporting Bugs

If you find a bug:

1. Check if it's already reported in [Issues](https://github.com/mustafa-zidan/agents.md/issues)
2. If not, create a new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your browser/OS info

### Suggesting Features

We love feature suggestions! Please:

1. Check existing issues first
2. Create a new issue with:
   - Clear description of the feature
   - Why it would be useful
   - How it might work

### Improving Documentation

Documentation improvements are always welcome:

- Fix typos
- Clarify instructions
- Add examples
- Improve README sections

## Development Setup

1. Fork and clone the repository:
```bash
git clone git@github.com:YOUR-USERNAME/agents.md.git
cd agents.md
```

2. Install dependencies:
```bash
pnpm install
```

3. Start development server:
```bash
pnpm dev
```

4. Make your changes

5. Run tests (when available):
```bash
pnpm test
```

6. Build to ensure no errors:
```bash
pnpm build
```

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Update the template list in README if you added new templates
3. Ensure the build passes
4. Your PR will be reviewed by maintainers
5. Once approved, it will be merged

## Code Style

- Use TypeScript strict mode
- Follow existing code patterns
- Use functional components with hooks
- Keep components small and focused
- Add comments for complex logic
- Use meaningful variable names

## Template Guidelines

When adding templates:

- Be specific with commands (use actual commands, not placeholders)
- Include version-specific info if relevant
- Keep descriptions concise but informative
- Group related items logically
- Use consistent formatting
- Test that your template generates properly

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

## Code of Conduct

Be respectful, inclusive, and constructive. We're all here to make this project better.

Thank you for contributing! 🎉
