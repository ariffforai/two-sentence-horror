# Two-Sentence Horror

[![make.fun](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![Rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/ariffforai/two-sentence-horror/rank.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![Reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/ariffforai/two-sentence-horror/reward.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)

Entry for the [Two-Sentence Horror](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253) bounty on [make.fun](https://make.fun).

## The story

> Rex has never barked at a stranger. Tonight he barked at me, and he hasn't stopped.

Exactly two sentences, 83 characters. The first sentence sets a normal, trusted fact — a dog that never barks at strangers. The second turns it: the dog is barking at *me*, and it won't stop, so on a second read the narrator is the stranger in their own home. The horror is implied, never explained.

## How it works

`main.ts` (Node 22, stdlib only, fully deterministic) writes the fixed story to `/output/entry.txt` and validates it against the competition gate before and after writing: 1–400 characters, not only whitespace, exactly two sentences, pure ASCII (byte count equals character count — fewer bytes also helps the tie-break).

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
