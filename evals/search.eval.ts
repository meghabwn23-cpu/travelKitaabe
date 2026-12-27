// Scores search against the queries in searchQueries.ts. Run with `npm run eval:search`.
// A low score does not fail the run: this measures quality. It only fails if the query list is broken.

import { everyPlace, searchPlaces } from '@/data/places';

import { searchQueries } from './searchQueries';

const TOP = 3;

const percent = (n: number, total: number) => `${n}/${total} (${Math.round((n / total) * 100)}%)`;

const queries = Object.entries(searchQueries).flatMap(([group, list]) => list.map((q) => ({ group, ...q })));

it('has a valid query list', () => {
  const ids = new Set(everyPlace().map(({ place }) => place.id));
  const names = queries.map((q) => q.query.toLowerCase());
  expect(new Set(names).size).toBe(names.length);
  for (const q of queries) {
    expect(q.expected.length).toBeGreaterThan(0);
    expect(q.expected.filter((id) => !ids.has(id))).toEqual([]);
  }
});

it('scores search', () => {
  const results = queries.map((q) => {
    const found = searchPlaces(q.query).map(({ place }) => place.id);
    // Position of the first good answer, counting from 1. 0 means it was never found.
    return { ...q, count: found.length, rank: found.findIndex((id) => q.expected.includes(id)) + 1 };
  });
  const passed = results.filter((r) => r.rank > 0 && r.rank <= TOP);

  const lines = [
    '',
    `Search eval: ${queries.length} searches, ${everyPlace().length} places`,
    '',
    `Good answer in the top ${TOP}: ${percent(passed.length, results.length)}`,
    `Good answer first:        ${percent(results.filter((r) => r.rank === 1).length, results.length)}`,
    `Nothing found at all:     ${percent(results.filter((r) => r.count === 0).length, results.length)}`,
    '',
    ...Object.keys(searchQueries).map((group) => {
      const inGroup = results.filter((r) => r.group === group);
      return `  ${group.padEnd(20)} ${percent(inGroup.filter((r) => passed.includes(r)).length, inGroup.length)}`;
    }),
    '',
    'Missed:',
    ...results
      .filter((r) => !passed.includes(r))
      .map((r) => {
        const why = r.count === 0 ? 'nothing found' : r.rank ? `good answer was number ${r.rank}` : 'only wrong places';
        return `  ${r.query} - ${why}`;
      }),
    '',
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
});
