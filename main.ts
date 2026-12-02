// Name the Final Boss — entry program (program/v1, Node 22).
//
// The entry is a single original boss name: "Quietus".
// Latin for "death; the ending of life" — also Hamlet's word for the
// release death brings ("when he himself might his quietus make").
// One word, seven letters: short enough to land on a boss health bar,
// heavy enough to sound like a verdict when spoken aloud, and fresh —
// not a blend of familiar fantasy parts (no Shadow/Dark/Void/Lord).
// It hints at finality and menace without explaining itself, and a
// player can repeat it days later and still feel the weight.
//
// Writes exactly "Quietus" (7 bytes, no trailing newline) to
// /output/entry.txt, deterministically, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// One word, seven letters — a verdict, not a name.
const NAME = "Quietus";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
