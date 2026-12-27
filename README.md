# Supernova Power

Groups the tokens and components of the Supernova Power design system: Accordion, Button and Tag.

- [Figma file](https://www.figma.com/design/4xV7NQu5r1mcMonsvOc8pj)
- Component documentation: [Accordion](docs/accordion.md), [Button](docs/button.md), [Tag](docs/tag.md)

## Get started

```sh
npm install
npm run storybook
```

Storybook opens at http://localhost:6006. Its MCP server, available at http://localhost:6006/mcp while Storybook runs, gives AI agents access to the components and their documentation.

## Use a component

```tsx
import { Accordion } from 'supernova-power';
import 'supernova-power/styles.css';

<Accordion title="Payment methods">Pay by card, bank transfer or direct debit.</Accordion>;
```

## Update a token

Edit `tokens/tokens.json`, then run `npm run tokens`. Token names match the Figma variables: `color/text/primary` in Figma is `--color-text-primary` in CSS.

## Checks

| Command | Role |
| --- | --- |
| `npm run typecheck` | Checks types |
| `npx playwright install chromium` | Installs the browser used by the tests, once |
| `npm test` | Runs every story in a browser, with interaction and accessibility checks |
| `npm run build` | Builds the package in `dist` |
| `npm run build-storybook` | Builds the static Storybook in `storybook-static` |

Each push to `main` runs these checks and publishes Storybook to GitHub Pages.
