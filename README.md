# Last Slice, One Line

[![make.fun bounty](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)

Entry for the make.fun bounty **Last Slice, One Line** — one line, in the
voice of the last slice of pizza left in the box that nobody took.
Max 140 characters.

## The line

> I watched four of my brothers disappear in eight minutes. Now it's just me, the grease stain, and a lid that closes like a period.

130 characters, one line.

## How it runs

`main.ts` (Node 22.18+, no dependencies, no network) validates the line —
non-empty, not only whitespace, at most 140 characters, a single line —
then writes it, with no trailing newline, to `entry.txt`:

```sh
node main.ts
```

That writes `/output/entry.txt` (the path the grader reads). For a local
playtest, point it somewhere else instead:

```sh
OUTPUT_DIR=/tmp/last-slice-test node main.ts
```

## License

MIT — see `LICENSE` (added by `makefun init`).
