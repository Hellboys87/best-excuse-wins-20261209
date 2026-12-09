import fs from "node:fs";

const entry =
  "My laptop finished the report, then updated itself, rebooted, and deleted it — so I spent the deadline writing this excuse instead.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
