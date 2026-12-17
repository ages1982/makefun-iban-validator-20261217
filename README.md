[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ages1982/makefun-iban-validator-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/ages1982/makefun-iban-validator-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

# One Pass, Mod 97, No Strings

Fastest bulk IBAN checksum validator in Node: one byte-level pass, spaces stripped, uppercase folded, mod-97 over the rearranged IBAN, exact '<CC> VALID/INVALID' output per line. A dependency-free Node 22 program (`main.mjs`) makes one
byte-level pass over the input: spaces are stripped, letters are
uppercased, each candidate is checked for the IBAN shape
(15-34 chars, two letters, two check digits, then alphanumerics) and
the mod-97 checksum over the rearranged IBAN, and one exact
`<CC> VALID` / `<CC> INVALID` line is written per candidate
(`XX INVALID` when fewer than two ASCII letters lead the line).

## Run it

With case files present it reads every `/input/<id>.in` and writes
`/output/<id>.out`. Otherwise it reads stdin:

```sh
printf 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n' | node main.mjs
# GB VALID
# DE INVALID
# XX INVALID
```
