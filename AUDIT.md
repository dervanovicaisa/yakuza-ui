# Initial audit

Before changes, this repository was a Create React App demo rather than a
reusable component library.

- The package was private, used `react-scripts`, and had no library build or
  public component entry point.
- `Button` and `Input` were JavaScript components with incomplete/inconsistent
  props; their SCSS used generic selectors and hard-coded values.
- The app, sidebar, and demo views were shipped alongside the components.
- The README contained only Create React App setup instructions.
- CRA starter assets and reporting code were unused, and the app test still
  asserted that the default “learn React” link existed.
- The sidebar displayed the Devchallanges.io brand and used loose equality.
- `App` passed the unsupported `exact` prop to a React Router v6 `Route`.
- The app stylesheet referenced Material Icons through a placeholder external
  font URL.

The owner has confirmed that the design was created in-house and may be
redistributed as a public library.

## Phase 1 findings

- The public API is limited to `Button` and `Input`. `Badge` and `Card` are
  intentionally outside the current scope and are not exported.
- Components use TypeScript, CSS Modules, forwarded refs, and native HTML
  attributes. The package entry point imports shared CSS tokens.
- `Button.label` is retained as a deprecated compatibility prop; `children`
  is the preferred API.
- `Input.multiline` selects a textarea and uses `rows` with a default of 4.
- The previous generic SCSS selectors and CRA branding have been removed.
- Remaining work: complete Storybook stories, package smoke testing, and
  contributor documentation.

## Breaking API migration

| Previous API | Current API |
| --- | --- |
| SCSS class names | CSS Modules and public `variant`, `size`, `error`, and layout props |
| JavaScript `Button` props | Typed `ButtonProps` with native button attributes |
| JavaScript `Input` props | Typed `InputProps` with native input or textarea attributes |
| `label` as the only Button content | `children`; `label` remains deprecated |

## Phase 7 release findings

- `npm run check` covers linting, 10 component tests, and library build.
- Storybook builds from React + Vite and includes the accessibility addon.
- `npm pack --dry-run` produces 16 package files without Storybook sources.
- A clean React smoke project successfully installed and built the package.
- Remaining publication steps require GitHub push, GitHub Pages activation,
  and an owner-approved `npm publish`.
