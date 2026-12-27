// Generates src/tokens.css from tokens/tokens.json (W3C design tokens format).
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const tokens = JSON.parse(readFileSync(new URL('tokens/tokens.json', root), 'utf8'));

const lines = [];
const walk = (node, path) => {
  if ('$value' in node) {
    const value = String(node.$value).replace(/\{([^}]+)\}/g, (_, ref) => `var(--${ref.replaceAll('.', '-')})`);
    lines.push(`  --${path.join('-')}: ${value};`);
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith('$')) walk(child, [...path, key]);
  }
};
walk(tokens, []);

writeFileSync(
  new URL('src/tokens.css', root),
  `/* Generated from tokens/tokens.json. Run "npm run tokens" to update. */\n:root {\n${lines.join('\n')}\n}\n`,
);
