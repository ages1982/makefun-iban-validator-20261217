// Fastest bulk IBAN checksum validator (Node 22, no dependencies).
// One byte-level pass over the whole input: spaces/tabs/CR are stripped,
// a-z is uppercased in place, and each line is judged from a 34-byte
// scratch buffer -- no per-line strings, regexes, or BigInt. The mod-97
// check walks the rearranged IBAN (chars 4..end, then 0..3), expanding
// letters to their two-digit values (A=10 .. Z=35) in the remainder.
// Output bytes are written straight into a preallocated buffer.
// Reads /input/<id>.in -> /output/<id>.out for every case file present;
// with no case files it reads stdin and writes stdout (the public sample).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const VALID = [86, 65, 76, 73, 68]; // VALID
const INVALID = [73, 78, 86, 65, 76, 73, 68]; // INVALID

function judge(buf) {
  const n = buf.length;
  if (n === 0) return Buffer.alloc(0);
  // Upper bound: 11 output bytes per line ("CC INVALID\n").
  let lines = 1;
  for (let i = 0; i < n; i++) if (buf[i] === 10) lines++;
  const out = Buffer.allocUnsafe(lines * 11);
  let o = 0;
  const s = new Uint8Array(34); // cleaned chars of the current line
  let len = 0; // cleaned length (may exceed 34; only first 34 stored)
  let bad = false; // a char that can never appear in a valid IBAN

  const emit = () => {
    const c0 = len > 0 ? s[0] : 0;
    const c1 = len > 1 ? s[1] : 0;
    const lead = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90;
    let valid = false;
    if (lead && !bad && len >= 15 && len <= 34 &&
        s[2] >= 48 && s[2] <= 57 && s[3] >= 48 && s[3] <= 57) {
      let rem = 0;
      for (let k = 0; k < len; k++) {
        const c = s[k < len - 4 ? k + 4 : k - (len - 4)];
        rem = c >= 65 ? (rem * 100 + c - 55) % 97 : (rem * 10 + c - 48) % 97;
      }
      valid = rem === 1;
    }
    out[o++] = lead ? c0 : 88; // X
    out[o++] = lead ? c1 : 88;
    out[o++] = 32;
    const word = valid ? VALID : INVALID;
    for (let i = 0; i < word.length; i++) out[o++] = word[i];
    out[o++] = 10;
    len = 0;
    bad = false;
  };

  for (let i = 0; i < n; i++) {
    let c = buf[i];
    if (c === 10) { emit(); continue; } // \n ends a candidate
    if (c === 32 || c === 9 || c === 13) continue; // strip space/tab/CR
    if (c >= 97 && c <= 122) c -= 32; // uppercase
    if (!((c >= 65 && c <= 90) || (c >= 48 && c <= 57))) bad = true;
    if (len < 34) s[len] = c;
    len++;
  }
  // A final line with no trailing newline is still a candidate; a
  // trailing newline already emitted its line, so nothing is owed.
  if (buf[n - 1] !== 10) emit();
  return out.subarray(0, o);
}

let files = [];
try { files = readdirSync("/input").filter((f) => f.endsWith(".in")); } catch {}
if (files.length) {
  mkdirSync("/output", { recursive: true });
  for (const f of files) {
    writeFileSync("/output/" + f.slice(0, -3) + ".out", judge(readFileSync("/input/" + f)));
  }
} else {
  const data = readFileSync(0);
  if (data.length) process.stdout.write(judge(data));
}
