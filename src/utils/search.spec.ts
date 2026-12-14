import { expect, test } from 'vitest';
import { searchExcerpt, searchPosts } from './search';

const entries = [
  { title: 'Routing', url: '/routing/', year: '2026', tags: ['react'], text: 'search parameters' },
  { title: 'Search', url: '/search/', year: '2025', tags: ['react'], text: 'forms' },
  { title: 'Search filters', url: '/filters/', year: '2025', tags: ['astro'], text: 'filters' },
];

test('prioritizes titles over body matches, keeping the original order for ties', () => {
  expect(searchPosts(entries, ' SEARCH ', '', '').map((entry) => entry.url)).toEqual(['/search/', '/filters/', '/routing/']);
});

test('combines terms across fields with exact tag and year filters', () => {
  expect(searchPosts(entries, 'routing parameters', 'react', '2026')).toEqual([entries[0]]);
  expect(searchPosts(entries, '', 'react', '2025')).toEqual([entries[1]]);
  expect(searchPosts(entries, 'parameters', 'react', '2025')).toEqual([]);
});

test('shows the matching phrase in context with original casing and literal punctuation', () => {
  const text = `React ${'example '.repeat(40)}Build React + TypeScript ${'example '.repeat(40)}`;
  expect(searchExcerpt(text, 'react +')).toMatch(/^….*Build React \+ TypeScript.*…$/);
  expect(searchExcerpt(text, 'unrelated')).toBe('');
  expect(searchExcerpt(text, ' ')).toBe('');
  expect(searchPosts([{ ...entries[0], text }], 'typescript', '', '')).toHaveLength(1);
});
