# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun bounty](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![make.fun rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/h05meigames/alarm-clock-resignation-letter-01/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![make.fun reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/h05meigames/alarm-clock-resignation-letter-01/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

One line, at most 199 characters: an alarm clock's resignation letter to
the owner who keeps hitting snooze — built for the [make.fun bounty "Your
Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2).

## The letter

> I hereby resign, effective 6 a.m. Monday, having been hit 1,642 times for ringing on time. My replacement, your phone, has been warned.

A real resignation in one sentence: a grievance (hit 1,642 times), a last
day (6 a.m. Monday — it quits at its next shift), and a handover (the
replacement has been warned). The joke is the clock's deadpan seriousness:
it treats the snooze button as a workplace assault and files the warning
like HR.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes that one line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), self-checking the
gate first: UTF-8, 1–199 characters, exactly one line, no URL.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Play it

Try it here: https://make.fun/r/0ene8b3q
