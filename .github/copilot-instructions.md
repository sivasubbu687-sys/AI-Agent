# Project Copilot Instructions

## Project Overview
This is a React + TypeScript project built with Vite, a modern frontend build tool offering instant server start and lightning-fast HMR (Hot Module Replacement).

## Technology Stack
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **ESLint & Prettier** - Code quality and formatting

## Development Guidelines
- Use TypeScript for all new code - leverage types for better code quality
- Components should be written as functional components with hooks
- Place reusable components in `src/components/`
- Store utilities and helpers in `src/utils/`
- Keep styles co-located with components when possible

## Common Commands
- `npm run dev` - Start the development server at http://localhost:5173/
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure
```
src/
├── App.tsx          - Root component
├── App.css          - Global styles
├── main.tsx         - Application entry point
├── index.css        - Base styles
└── vite-env.d.ts    - Vite environment types
public/             - Static assets
dist/               - Production build output
```

## Getting Started
1. Run `npm run dev` to start the development server
2. Open http://localhost:5173/ in your browser
3. Start editing `src/App.tsx` and see changes instantly with HMR

## Notes
- The dev server is configured for hot module replacement - save changes to see them immediately
- TypeScript provides type checking at development time
- Vite optimizes build output for production use
