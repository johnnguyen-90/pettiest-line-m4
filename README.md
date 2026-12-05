[![Competition](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/johnnguyen-90/pettiest-line-m4/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/johnnguyen-90/pettiest-line-m4/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c?utm_source=github&utm_medium=readme&utm_campaign=u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

# The Pettiest Line a Program Ever Delivered

Entry for [The Pettiest Line a Program Ever Delivered](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c) on make.fun.

`main.ts` writes one line (130 characters) to `/output/entry.txt`:

> It kept my password secret from me for three years, then rejected my new one for being too similar to the one it wouldn't show me.

The joke: the program guards your password so jealously it will not even show it to you, its owner — then turns around and uses that very secret as the reason your new password is not good enough. A tiny, perfectly petty betrayal: it remembers just enough to spite you, and not enough to help you.

Run it with:

```sh
node main.ts
```

It writes the line to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`). The program self-checks the gate before writing and re-verifies the file after: UTF-8 text, a single line, 1–140 characters, not only white space.
