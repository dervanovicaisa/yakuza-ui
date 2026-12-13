# Yakuza UI

Yakuza UI is a lightweight React component library built with TypeScript and
CSS Modules.

## Components

- `Button`
- `Input`

## Installation

```bash
npm install yakuza-ui
```

## Usage

Import the package styles and the components you need:

```tsx
import "yakuza-ui/styles.css";
import { Button, Input } from "yakuza-ui";

export function Example() {
  return (
    <div>
      <Input label="Name" placeholder="Enter your name" fullWidth />
      <Button variant="default" type="button">
        Save
      </Button>
    </div>
  );
}
```

The package entry point also imports the design tokens. Individual component
CSS is bundled in `styles.css`.

SVG brand assets are included in the package under `public/` for repository and
product usage.

## Theming

Dark mode is the recommended default. Add the `dark` class to your root element,
or use `data-theme="dark"`:

```html
<html class="dark">
```

To copy the tokens into an app's `globals.css`, use the `:root` light variables
and `.dark` variables from `src/styles/tokens.css`. The variables use shadcn's
HSL format: values omit `hsl()` and component CSS applies it with `hsl(...)`.

## Brand assets

The package repository includes dark and light wordmarks plus a square mark:

- `public/logo.svg`
- `public/logo-light.svg`
- `public/logo-mark.svg`
- `public/logo-mark-light.svg`
- `public/favicon.svg`

## Contrast

The primary and muted foreground pairs were checked in both themes:

| Pair | Contrast |
| --- | --- |
| Light `primary` / `primary-foreground` | 6.27:1 |
| Light `muted-foreground` / `card` | 4.86:1 |
| Dark `primary` / `primary-foreground` | 5.64:1 |
| Dark `muted-foreground` / `card` | 7.40:1 |

## Development

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
npm run storybook
npm run build-storybook
```

The live Storybook is published from the repository's GitHub Pages workflow.

## API notes

- `Button` supports `variant`, `size`, `loading`, `fullWidth`, `startIcon`, and
  `endIcon`.
- `Input` supports labels, helper text, error states, icons, textarea mode,
  controlled values, and native input attributes.

## License

MIT. See [LICENSE](./LICENSE).
