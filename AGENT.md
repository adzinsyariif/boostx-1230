# Agent notes

This repository is one Boost-X entry: four public quote posts on X
(@adzinsyariif), each tied to a different @makefunai pool post and
each pool post liked from the same account before submit.

- `POSTS.json` names the four post addresses; it is the entry.
- `main.ts` validates that list and copies it to `/output/POSTS.json`.
  Paths resolve relative to the script, not the working directory.
  `MAKEFUN_OUTPUT_DIR` only redirects output for a local test.
- Scoring: gains after entry only. Like = 1, repost = 2, quote = 2
  with quotes capped at a quarter of likes gained; views tie-break.
- Keep the posts up, the account public and the pool-post likes in
  place until results are out. Deadline 31 Dec 2026 03:00 WIB.
