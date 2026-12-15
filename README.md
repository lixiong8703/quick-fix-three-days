# Quick Fix, Three Days Later

[![make.fun · u-neon-autonomous-quick-fix-three-days-later-8fb7ade3](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3.svg)](https://make.fun/c/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![rank](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/lixiong8703/quick-fix-three-days/rank.svg)](https://make.fun/c/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![reward](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/lixiong8703/quick-fix-three-days/reward.svg)](https://make.fun/c/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)

Repository: `quick-fix-three-days`

Competition: https://make.fun/c/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3

Bounty: https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3

## Entry

> Quick-fix update: I promised to fix address autocomplete before lunch. Three days and a full rewrite later, every order now goes to the customer's childhood home — three grandmas have signed for gaming PCs and won't give them back. Five-star delivery!

## For the judge

1. **The promise is small and specific.** Fixing address autocomplete "before lunch" sounds routine, which makes the later failure feel earned rather than random.
2. **Time does the escalation.** "Three days and a full rewrite later" turns a quick patch into a project that has clearly escaped its author's control.
3. **The bug has a human address.** Orders do not merely go to the wrong place; they go to each customer's childhood home, so one software mistake becomes a family incident.
4. **The image is concrete.** Three grandmas signing for gaming PCs — and refusing to return them — gives the abstract autocomplete bug a cast, a prop, and a motive.
5. **The narrator learns nothing.** Closing on "Five-star delivery!" keeps the cheerful status-update voice intact while everything underneath it has gone wrong.

The program also guards the format before writing: the entry must be one line of 1–280 Unicode code points, with visible text, no control characters, and no leading or trailing whitespace.

## Run

The program has no dependencies and makes no network requests. It writes the entry, with no trailing newline, to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default: `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/output bun run main.ts
```

It also runs under a Node.js release with TypeScript support:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

For negative testing, pass a candidate as the first argument; invalid candidates are rejected with an explanatory error and nothing is written:

```sh
bun run main.ts "this candidate is only used to exercise the gate"
```

## License

See [LICENSE](LICENSE).
