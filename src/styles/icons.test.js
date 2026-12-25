import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';

it('the cut-down icon font covers every icon the app names', () => {
  const files = readdirSync('src', { recursive: true }).filter((file) => /\.(svelte|js)$/.test(file) && !/\.test\.js$/.test(file));
  const source = files.map((file) => readFileSync(`src/${file}`, 'utf8')).join('\n');
  const named = [
    ...source.matchAll(/\bti-([a-z0-9]+(?:-[a-z0-9]+)*)/g),
    ...source.matchAll(/icon: '(?!ti-)([a-z0-9-]+)'/g),
  ].map((match) => match[1]);
  const css = readFileSync('src/styles/icons.css', 'utf8');
  expect(named.length).toBeGreaterThan(30);
  expect([...new Set(named)].filter((name) => !css.includes(`.ti-${name}:before`))).toEqual([]);
});
