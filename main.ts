// Numeric model, not a slogan: an anchor spot price plus one drift
// assumption, rounded to a checkable figure, formatted as one line.
// Coordinator revision: one number, one reason — no second hedge line.
//
// Anchor: BTC traded near $47,750 on 13 Dec 2026 after flushing to
// roughly $46,700 on 10 Dec and printing higher lows since.
// Assumption: thin year-end liquidity + crowded shorts = a squeeze
// drift of +3.14% into Friday 18 Dec, stalling under the round number.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Call {
  anchorUsd: number;
  drift: number; // fractional move into next Friday
  fridayLabel: string;
  reason: string;
}

const call: Call = {
  anchorUsd: 47750,
  drift: 0.0314,
  fridayLabel: "next Friday (18 Dec)",
  reason:
    "higher lows after the flush, in thin year-end liquidity, favour a short squeeze stalling under the round-number magnet",
};

function targetUsd(c: Call): number {
  const raw = c.anchorUsd * (1 + c.drift);
  return Math.round(raw / 10) * 10; // nearest $10: exact, checkable
}

function render(c: Call): string {
  const price = targetUsd(c).toLocaleString("en-US");
  const line = `BTC $${price} ${c.fridayLabel} — ${c.reason}.`;
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry length ${line.length} outside 1..160`);
  }
  return line + "\n";
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, render(call), "utf-8");
