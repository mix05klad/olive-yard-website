# Olive Yard by Marinos — Development Guidelines

## Project

Premium traditional business website for Olive Yard by Marinos, established in 1998 in Exo Chora, Zakynthos, Greece.

The primary audience is international tourists.

## Technology Stack

- Next.js 16.2.7 — App Router
- React 19.2.4
- TypeScript
- Tailwind CSS v4
- Git and GitHub
- next-intl for planned internationalization

## Development Rules

- Preserve the existing architecture and visual identity.
- Prefer Server Components whenever possible.
- Use Client Components only when necessary.
- Write clean, modular and reusable TypeScript.
- Avoid unnecessary dependencies.
- Do not use the TypeScript `any` type without justification.
- Do not modify unrelated files.
- Do not redesign existing sections without approval.
- Never invent business information.
- Never expose environment variables or credentials.

## Design System

- Brand aesthetic: Premium Traditional.
- Preserve the existing color tokens in globals.css.
- Typography: Playfair Display and Lato.
- Prioritize mobile-first responsive design.
- Use authentic local photography whenever available.

## Internationalization

- English is the default language.
- Greek is the secondary language.
- All user-facing content must be translatable.
- Preserve SEO-friendly localized URLs.
- Avoid hardcoded user-facing text after migration.

## Quality Requirements

- Target WCAG 2.2 AA accessibility.
- Support keyboard navigation and visible focus indicators.
- Optimize images and page performance.
- Validate changes using ESLint and production builds.
- Test desktop and mobile layouts.

## Workflow

1. Inspect the relevant existing files.
2. Propose an implementation plan.
3. Request approval before major architectural changes.
4. Implement only the assigned task.
5. Run relevant validation checks.
6. Summarize changed files, test results and remaining issues.

Never push, merge, deploy or perform destructive Git operations without explicit approval.