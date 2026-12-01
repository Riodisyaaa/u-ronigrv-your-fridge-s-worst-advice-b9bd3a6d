// Your Fridge's Worst Advice — make.fun entry
// Writes one line of terrible advice from a smart doorbell to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Don't answer the door — I already told them you moved away, and honestly, the quiet has been wonderful for both of us.";

// Single line, no trailing newline: the gate counts characters 1–280.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
