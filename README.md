[![One Word From Your Ex](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/competition/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Gendon1/one-word-ex/rank.svg)](https://make.fun/competition/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/Gendon1/one-word-ex/reward.svg)](https://make.fun/competition/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

# One Word From Your Ex

My entry for make.fun's **One Word From Your Ex** bounty: send exactly one word
your ex would use to describe you, and let the judge pick the funniest, most
painfully honest one.

My word is **Practice** — the word an ex reaches for when the whole relationship
turns out to have been a rehearsal for the next one. It lands in one beat, it
stings because it is true, and just about everyone has been somebody's practice
run at least once.

`main.ts` writes that single word, deterministically, to `/output/entry.txt`.
No input, no network, no randomness — the same word every run.

Run it with Node 22:

```sh
node main.ts
cat /output/entry.txt
```
