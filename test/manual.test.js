import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('manual rules have one home and contextual links resolve', () => {
  const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
  const manual = read('../OPERATIONS.md');
  const app = read('../src/app.js');
  const outside = app + read('../README.md') + read('../index.html');
  const sections = [...manual.matchAll(/^## (?:The )?(\w+).*$/gm)].map(match => match[1].toLowerCase());
  assert.equal(new Set(sections).size, 7);
  for (const [, section] of app.matchAll(/help\('([^']+)'\)/g)) assert.ok(sections.includes(section), section);
  const sentences = manual.replaceAll('**', '').split('\n').filter(line => line && !line.startsWith('#'))
    .flatMap(line => line.split(/(?<=[.!?])\s+/));
  assert.equal(new Set(sentences).size, sentences.length);
  for (const sentence of sentences) assert.ok(!outside.includes(sentence), sentence);
});
