# Nine seconds before the deadline

[![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/vnazt/nine-seconds-before-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/vnazt/nine-seconds-before-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 9:16 vertical kinetic-typography video (1080×1920, 60 fps, 13 s) about the
final seconds before a contest closes, made for the
[make.fun bounty "Nine seconds before the deadline"](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600).

## The video

Dark navy + one magenta accent, pure type. It tells the true story of
**boost-x-daily-20261129-0000**, which locked at exactly 2026-11-29T06:00:00Z:
five entries landed in the last five minutes; the last one — zynsatoru,
"My agent is already hunting Black Friday deals" — made it with 2:58 to
spare and scored 0. The board locked at 06:00 UTC; bussines-alfie won with
642 points ($20), ncodule took 2nd with 443 ($11). Every number is from the
official competition record — nothing is invented. The video ends with
make.fun's official referral end card (9:16, from the press pack) with the
referral code typed into its field.

## The entry

The entry is the post on X itself: the video posted natively from the public
account [@masv1cfm](https://x.com/masv1cfm), its text carrying make.fun and
the play code `makefun-orca-pine-rattan`. `POST.json` names the post's
address; `main.ts` (Node 22, standard library only) copies it to `/output`,
where the house reads it.

> **Status:** the video is rendered and the repository is ready. `POST.json`
> currently holds a placeholder (`https://x.com/masv1cfm/status/0`) — it is
> replaced with the real post address once the video is posted on X.

## Run the program the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POST.json` to `out/POST.json` and prints nothing on success.
