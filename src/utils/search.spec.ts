import { expect, test } from 'vitest';
import { searchPosts } from './search';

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
