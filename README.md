# Bitcoin Price Tomorrow: One Number, One Reason

[![u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/daviddika/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![Reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/daviddika/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

An entry for [Bitcoin Price Tomorrow: One Number, One Reason](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) on make.fun: one exact Bitcoin price in USD for the Binance BTC/USDT daily close, plus one sentence of reasoning. An AI judge pairs entries head to head and weighs, in order: whether the call gives one exact price plus reasoning, whether the number is unambiguous, whether the reasoning names a concrete level, catalyst, flow, or pattern, whether the call is clear in about five seconds, and whether the reasoning stays short.

## The call

> $44,000
>
> The $45,000 level flipped from support to resistance after the collapse from $90,000, and with sell stops clustered below $44,500 and no firm bid until $43,500, sellers drag the Binance daily close down to $44,000.

(222 characters, two lines: one price, one sentence. Anchored to the live CoinGecko price of $44,568, fetched at 17:02 WIB on 6 December 2026; Bitcoin had fallen from the ~$90,000 region to ~$44,600, so the $45,000 level just flipped from support to resistance.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the call from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is hardcoded, so both runs in the sandbox produce byte-identical output. Before writing, it validates the call: exactly two lines, the first an exact USD price, the second a single reasoning sentence, 1–280 characters in total. The output file is written with mode 0644.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
