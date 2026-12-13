# Contributing

Use the existing TypeScript and CSS Module patterns. Keep component APIs small
and preserve native HTML attributes through `...rest`.

Before opening a pull request:

```bash
npm run check
npm run build-storybook
```

For a component change, add focused Vitest coverage and a Storybook story for
each meaningful state. Accessibility work should include keyboard and reduced
motion checks.
