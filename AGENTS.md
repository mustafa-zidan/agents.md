# AGENTS.md

This file provides instructions and context for AI coding agents working on this project.

## Project Overview

This is a React + TypeScript web application built with Vite. It's a generator tool for creating customized AGENTS.md files, similar to how gitignore.io works for .gitignore files.

## Setup Commands

- Install dependencies: `npm install` or `pnpm install`
- Start dev server: `npm run dev` or `pnpm dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

## Code Style & Conventions

- Use functional components with hooks
- Keep components small and focused
- Use proper key props in lists
- Use TypeScript strict mode
- Define explicit types for function parameters and return values
- Prefer const/let over var
- Use async/await for asynchronous operations

## Testing Instructions

- Currently no test suite configured
- Manual testing in browser required
- Test all features: search, tag selection, generation, copy, download

## Build & Deployment

- Build: `npm run build`
- The app is configured for GitHub Pages deployment via GitHub Actions
- Can also deploy to Vercel or Netlify by connecting the repository

## Project Structure

- `src/components/` - React components (SearchInput, TagList, OutputDisplay)
- `src/data/templates.ts` - Template library with all technology definitions
- `src/utils/generator.ts` - Logic for concatenating templates into AGENTS.md format
- `src/App.tsx` - Main application component
- `src/main.tsx` - Entry point

## Pull Request Guidelines

- Provide clear description of changes
- Test the application manually before submitting
- Ensure the build passes: `npm run build`
- Update README if adding new features
- When adding templates, follow the existing structure in `src/data/templates.ts`

## Additional Notes

- Templates are organized by category (Languages, Frameworks, Build Tools, etc.)
- Each template can contribute to different sections: setup, testing, codeStyle, buildDeploy, custom
- The generator merges templates intelligently by section
- CSS is vanilla (no framework) for simplicity
