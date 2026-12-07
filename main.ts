import * as fs from "node:fs";

// The most convincing lie a developer tells themselves right before
// shipping on a Friday: hand the blast radius to Monday-you, who was
// doomed all week anyway — the punch lands on "since Tuesday".
const line =
  "Friday me ships it, Monday me debugs it — and Monday me has had this coming since Tuesday.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
