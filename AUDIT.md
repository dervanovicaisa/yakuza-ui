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

Before publishing, the owner must verify the original design/challenge terms
and confirm that this project may be redistributed as a public library.
