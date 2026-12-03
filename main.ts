import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You tip the barista 20%, charge your phone at 60%, and leave me 1% to die on — noted.";

const entry = line.endsWith("\n") ? line : line + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
