import { TemplateDefinition } from './types';

export const rustTemplates: Record<string, TemplateDefinition> = {
  rust: {
    name: 'Rust',
    description: 'Rust programming language',
    category: 'Rust',
    content: {
      setup: [
        'Package management: Cargo (built-in)',
        'Install dependencies: `cargo build`',
        'Add dependency: Edit Cargo.toml or use `cargo add <crate>`',
        'Update dependencies: `cargo update`'
      ],
      codeStyle: [
        'Follow Rust API guidelines',
        'Run `cargo fmt` before committing',
        'Run `cargo clippy` for linting',
        'Document public APIs with doc comments'
      ],
      testing: [
        'Run tests: `cargo test`',
        'Run tests with output: `cargo test -- --nocapture`'
      ],
      buildDeploy: [
        'Build: `cargo build`',
        'Build release: `cargo build --release`'
      ]
    }
  },
};
