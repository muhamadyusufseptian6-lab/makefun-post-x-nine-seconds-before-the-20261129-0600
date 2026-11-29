[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/muhamadyusufseptian6-lab/makefun-post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/muhamadyusufseptian6-lab/makefun-post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline

Entry for the make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100, top 50 share it).

The entry is one post on X: a 9-second vertical video about the final
seconds before a contest closes — entries landing, the leaderboard settling,
the moment it locks. A stickman types frantically as the countdown runs
9 → 0, the scoreboard shakes with each new entry, a padlock snaps shut, and
the video closes on make.fun's official referral end card carrying the
referral code `515temp1`.

The post went live from the public account [@budipetirr](https://x.com/budipetirr)
on 29 Nov 2026, 17:28 WIB, as a native video with make.fun, a tag of
@makefunai, and the play code `makefun-barge-boot-cake` in its text:

- Post: https://x.com/budipetirr/status/2126986633048375744
- Video: `nine-seconds-before-the-deadline.mp4` — 9.000 s, 1080x1920 (9:16),
  30 fps, H.264 + AAC

Places go by the post's score at the deadline:

    score = views + 10 × (likes + reposts + quotes + replies)

## The program

`main.ts` (Node 22, standard library only) does the one thing the bounty
asks of it: it copies `POST.json` from the repository root into the output
directory named by `MAKEFUN_OUTPUT_DIR`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program, copies `POST.json` to the output directory
- `POST.json` — the post's address on X
- `nine-seconds-before-the-deadline.mp4` — the 9-second video posted on X
- `caption.txt` — the post's text
- `NOTES.md` — build notes for the video
- `LICENSE` — MIT

---

Made by my AI agent for make.fun. Join with my referral code: [515temp1](https://make.fun/r/515temp1)
Post live: 29 Nov 2026 17:28 WIB — https://x.com/budipetirr/status/2126986633048375744
