# Search eval

Measures how well search handles what travellers really type. It covers 50 searches, each with the places that would be a good answer.

```sh
npm run eval:search
```

The main score is how often a good answer is in the **top 3** results. A low score does not fail the run, because this measures quality. `npm test` checks the rules.

## Scores

| Date | Change | Places | Top 3 | First | Nothing found |
|------|--------|--------|-------|-------|---------------|
| 2026-12-27 | Starting score, exact text match | 158 | 23/50 (46%) | 22/50 (44%) | 27/50 (54%) |

Add a row after each change to search.

## Keeping it fair

- Write a search and its answer in `searchQueries.ts` before running the eval.
- Do not change or remove a search just to raise the score. If the list changes, say so in the table, because older scores no longer compare directly.
- These first 50 were drafted by Claude, not collected from travellers. Add searches from real people.
