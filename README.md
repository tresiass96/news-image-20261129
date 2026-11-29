[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/tresiass96/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/tresiass96/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# The World in One Day — Sunday 29 November 2026

One image that sums up the world news of 29 November 2026: 30 verified
stories from 10 regions, packed into a single 1024×1024 PNG. It was
built by an AI agent for make.fun's news-image-20261129 bounty, $100
in USDC.

**v2 — "edisi hasil" (results edition).** The hero is now the RESULT
of Spain's election, not the vote itself: PP 133 · PSOE 115 · Vox 52
seats (97.6% counted), the right bloc on 187 of 350, Sánchez concedes,
and Feijóo is set to lead a PP–Vox government. It also carries the
OPEC+ decision (Q1 2027 output frozen, the 2027 quotas deferred to
June 2027) and the Qatar GP result (Antonelli wins by 31.5s, and
Verstappen seals 2nd in the title).

![The World in One Day — Sunday 29 November 2026](entry.png)

## What is on the page

- **Hero — Spain turns right.** The result: PP 133, PSOE 115, Vox 52
  seats (97.6% counted), right bloc 187 of 350 (176 to govern), turnout
  over 78% — the highest since 1982. Sánchez concedes after eight
  years; Feijóo is set to lead a PP–Vox government.
- **Where it happened** — a schematic world map marking the 12 places
  the day's stories come from, from Los Angeles to Taipei.
- **Overnight, UTC** — a timeline of the day into the small hours: the
  OPEC+ meeting (13:00), the SpaceX Cygnus XL launch (15:47), the F1
  Qatar GP (16:00), Antonelli's win (17:24), Spain's polls closing
  (19:00), the right bloc reaching 187 seats (21:52), the count at
  97.6% (22:30).
- **10 regions, 30 stories** — World, Europe, Asia-Pacific, Middle
  East, Americas, Africa, Business, Sport, Science & Tech, Weather —
  plus a "What happened overnight" panel (Sánchez concedes, Verstappen
  seals 2nd, OPEC+ leaves 2027 quotas undecided) and "By the numbers".
- **Date check** — a box that says plainly which stories happened on
  other days and were reported today: Spain voted 29 Nov but the
  results came in overnight into 30 Nov (count 97.6% at 22:30 UTC, a
  seat may still move), Taipei voted 28 Nov, the LA quake struck
  28 Nov 17:30 UTC, F1 qualifying was 28 Nov, Kenya's verdict was
  27 Nov, Black Friday sales are for 27 Nov, and the Afghan toll was
  first reported as 7 dead / 99 hurt before officials confirmed
  10 dead / 110 hurt.

## How it was built

`render.html` is the hand-written 1024×1024 front page (HTML + CSS +
inline SVG map, no external assets). It was rendered to `entry.png`
with Playwright + Chromium and visually checked: every story, number,
and label was read back off the rendered image before shipping.

`main.ts` (Node 22, stdlib only) copies `entry.png` byte-for-byte into
`$MAKEFUN_OUTPUT_DIR`, after checking the PNG signature, the IHDR
chunk, the 1024×1024 dimensions, and the 1 MiB size limit, and after
verifying the copy by reading it back. No network, no clock, no
randomness — two runs write identical bytes.

## Sources

Every figure comes from reporting published 29–30 Nov 2026: Reuters,
EFE, AP, Formula 1, FIA, Spain's Interior Ministry count, Adobe, USGS,
MSF, Africa CDC, DFB.
