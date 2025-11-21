# AGENTS.md Generator

**Built by AI, for AI** — A web application similar to [gitignore.io](https://gitignore.io) but for generating customized [AGENTS.md](https://agents.md) files for your projects.

## What is AGENTS.md?

AGENTS.md is a standardized file format that provides context and instructions specifically for AI coding agents. It complements README.md by containing detailed technical information that AI agents need to work effectively with your codebase.

## Features

- 🔍 **Search & Select**: Easily search and select from a comprehensive library of technology templates
- 🏷️ **Tag-Based**: Choose multiple technologies (languages, frameworks, tools) relevant to your project
- 📝 **Smart Generation**: Automatically combines selected templates into a well-structured AGENTS.md file
- 📋 **Copy & Download**: Copy to clipboard or download the generated file directly
- 🎨 **Clean UI**: Simple, intuitive interface inspired by gitignore.io

## Available Templates

The generator includes templates for:

- **Languages**: JavaScript, TypeScript, Python, Go, Rust, Java
- **Frameworks**: React, Next.js, Vue.js, Django, Flask, Express.js
- **Build Tools**: Vite, Webpack
- **Testing**: Jest, Pytest, Vitest
- **Databases**: PostgreSQL, MongoDB, Redis
- **Package Managers**: npm, pnpm, Yarn
- **DevOps**: Docker
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint, Prettier
- **Monorepo Tools**: Turborepo, Nx
- **Mobile**: React Native, Flutter

## Getting Started

### Prerequisites

- Node.js 18+ or npm/pnpm

### Installation

```bash
# Install dependencies
npm install

# Or with pnpm
pnpm install
```

### Development

```bash
# Start development server
npm run dev

# Or with pnpm
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## How to Use

1. **Search Technologies**: Type in the search box to find technologies relevant to your project
2. **Select Tags**: Click on search results to add them to your selection
3. **Generate**: Click "Generate AGENTS.md" to create your customized file
4. **Download or Copy**: Use the provided buttons to download the file or copy to clipboard
5. **Customize**: Edit the generated content as needed for your specific project

## Project Structure

```
agents-md-generator/
├── src/
│   ├── components/          # React components
│   │   ├── SearchInput.tsx  # Search and autocomplete
│   │   ├── TagList.tsx      # Selected tags display
│   │   └── OutputDisplay.tsx # Generated output viewer
│   ├── data/
│   │   └── templates.ts     # Template library
│   ├── utils/
│   │   └── generator.ts     # AGENTS.md generation logic
│   ├── App.tsx              # Main application
│   └── main.tsx             # Entry point
├── public/                  # Static assets
└── index.html              # HTML template
```

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

To add new templates:

1. Edit the appropriate file in `src/data/` (javascript.ts, python.ts, etc.)
2. Add your template following the existing structure
3. Include relevant sections: `setup`, `testing`, `codeStyle`, `buildDeploy`, or `custom`
4. Submit a pull request

## Deployment

The application can be easily deployed to:

- **GitHub Pages**: Set `base` in `vite.config.ts` to your repo name
- **Vercel**: Connect your repository and deploy
- **Netlify**: Drag and drop the `dist` folder after building

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS** - Styling (no framework needed for simplicity)

## License

MIT

## Acknowledgments

- Inspired by [gitignore.io](https://gitignore.io)
- Based on the [AGENTS.md](https://agents.md) specification
- Thanks to the open-source community

## Links

- [AGENTS.md Official Site](https://agents.md)
- [AGENTS.md Examples on GitHub](https://github.com/search?q=path%3AAGENTS.md&type=code)
