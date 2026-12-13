# Yakuza UI

Yakuza UI is a lightweight React component library built with TypeScript and
CSS Modules.

## Components

- `Button`
- `Input`
- `Badge`
- `Card`

## Installation

```bash
npm install yakuza-ui
```

## Usage

Import the package styles and the components you need:

```tsx
import "yakuza-ui/styles.css";
import { Badge, Button, Card, Input } from "yakuza-ui";

export function Example() {
  return (
    <Card title="Account" description="Update your profile">
      <Input label="Name" placeholder="Enter your name" fullWidth />
      <Badge variant="gold">Premium</Badge>
      <Button variant="default" type="button">
        Save
      </Button>
    </Card>
  );
}
```

The package entry point also imports the design tokens. Individual component
CSS is bundled in `styles.css`.

## Development

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

## API notes

- `Button` supports `variant`, `size`, `loading`, `fullWidth`, `startIcon`, and
  `endIcon`.
- `Input` supports labels, helper text, error states, icons, textarea mode,
  controlled values, and native input attributes.
- `Badge` supports `default`, `secondary`, `outline`, and `gold` variants.
- `Card` supports optional `title`, `description`, and arbitrary children.

## License

MIT. See [LICENSE](./LICENSE).
