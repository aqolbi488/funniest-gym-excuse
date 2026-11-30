import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "My Fitbit died at 3am and my steps stopped counting.",
  "utf8",
);
