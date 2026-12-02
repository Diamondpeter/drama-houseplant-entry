// Drama Queen Houseplant — make.fun entry
// One line in the voice of a houseplant nobody has watered.
// Judge's brief, in order: (1) on-subject complaint, neglect clear in the
// line; (2) drama — betrayal, doom, wounded dignity, open accusation;
// (3) humour — deadpan understatement, absurd precision, a turn at the end;
// (4) one clear character and voice; (5) a fresh angle, clear at a glance.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.

import { mkdir, writeFile } from "node:fs/promises";

// Twelve candidates drafted for this bounty. Each was scored against the
// judge's brief in order, pairwise, first difference deciding:
//  1 "I have filed a formal complaint with the sun, the soil and the dust
//    on this shelf, and none of you have answered." — bureaucratic, but the
//    laugh is thin and the accusation is vague.
//  2 "Day 14 without water. I have begun photosynthesizing out of spite,
//    and it is not working." — strong turn, but the grievance is against
//    nobody; the drama is self-inflicted.
//  3 "You bought me to clean the air. I am now the one thing in this room
//    that cannot breathe." — high stakes, but the laugh is thinner than the
//    drama; the irony is a familiar angle.
//  4 "I was a gift. I came with a care card. You have read neither of us."
//    — wounded dignity, clean voice, but no absurd precision to laugh at.
//  5 "You watered the cactus today. The cactus. It stores its own water."
//    — CHOSEN. Betrayal by unfairness, deadpan repetition, absurd precision
//    ("It stores its own water"), one wounded voice, and a fresh angle: the
//    plant that needs water least is the one that got it.
//  6 "I have watched you water the garden, fill the dog's bowl and make
//    your third coffee, and I am done pretending this is an accident." —
//    open accusation and a funny list, but the laugh is spread thin across
//    the list and "you water everything but me" is a familiar complaint.
//  7 "Eleven days dry, and you still introduce me to guests as 'the
//    low-maintenance one'." — good wounded dignity, but the punch lands
//    softer than the cactus's.
//  8 "If I die, scatter my leaves on your houseplants group chat so they
//    know what happens here." — the group-chat image muddies the voice.
//  9 "I am not asking for much. One glass. The same glass you leave
//    half-finished on the table every night." — precise accusation, but no
//    turn at the end; it trails off instead of landing.
// 10 "The label said water weekly. It is week three, and I have started
//    writing my will in the dust on my own leaves." — doom is strong, the
//    will-in-dust image is good, but it reads as two jokes stitched together.
// 11 "You named me Fern. I am a fern. I need water the way you need Wi-Fi,
//    and you would never let yours go dry." — the comparison is neat, but
//    the Wi-Fi parallel is a well-worn angle.
// 12 "I held on through two holidays, one heatwave and your 'new routine',
//    and this is how you repay loyalty." — betrayal is there, but it leans
//    on a list and never lands a laugh.
//
// Final, candidate 5 against candidate 6: both pass on-subject. Candidate 6
// leads slightly on open accusation, but candidate 5 leads by much more on
// the laugh (the deadpan "It stores its own water" is the sharpest single
// beat of the twelve) and on freshness, so candidate 5 takes it.

const CHOSEN_LINE =
  "You watered the cactus today. The cactus. It stores its own water.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function gateCheck(line: string): void {
  // The gate counts characters, and this file is byte-identical to the line:
  // no trailing newline is added, so the character count and the byte count
  // of plain ASCII text agree. A non-ASCII line would need a byte check.
  const byteLength = new TextEncoder().encode(line).length;
  if (byteLength !== line.length) {
    throw new Error("entry must be plain ASCII so chars equal bytes");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, gate needs ${MIN_CHARS} to ${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

async function main(): Promise<void> {
  gateCheck(CHOSEN_LINE);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", CHOSEN_LINE, "utf8");
  console.log(`wrote /output/entry.txt (${CHOSEN_LINE.length} chars)`);
  console.log(CHOSEN_LINE);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
