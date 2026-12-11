import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, I'm not dying — I'm just finally closing all 83 tabs you promised to read someday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
