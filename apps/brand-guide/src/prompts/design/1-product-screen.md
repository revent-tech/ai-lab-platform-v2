---
title: Product screen
use: Builds a screen from the shared components.
tool: Claude Code or another coding agent, in this repository
---

Build this screen: {{Screen | a list of campaign drafts waiting for approval}}.

What people come to do there: {{Main task | read a draft and approve it, or send it back with a note}}

Before you write code, read AGENTS.md and look at the components in packages/ui/src/components and their examples in apps/brand-guide/src/examples.

- Use @repo/ui components. If one is missing, tell me what is missing and why before you add it.
- Colors, radii and fonts come from the theme's tokens. No raw color values.
- One filled button on the screen, for the main task. Everything else is quieter.
- Design the loading, empty, error and long-text states as well.
- It has to work in English and Arabic (right to left), in light and dark, at 375 px wide and by keyboard.
- Write real labels: a button says what happens, and an error says what to do next.

When it runs, look at it in the browser in all of those combinations and show me screenshots.
