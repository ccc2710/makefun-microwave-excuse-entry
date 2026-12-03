import { mkdirSync, writeFileSync } from "node:fs";

// The microwave's excuse: one line, spoken by the appliance itself.
const LINE = "I spun your soup for 3 minutes. The plate is lava, the soup is ice, and my contract says plates only.";

const MIN_LEN = 1;
const MAX_LEN = 280;

if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
  throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${LINE.length}`);
}

function save(text: string, path: string): void {
  const cut = path.lastIndexOf("/");
  if (cut > 0) mkdirSync(path.slice(0, cut), { recursive: true });
  writeFileSync(path, text + "\n", "utf8");
}

save(LINE, "/output/entry.txt");
save(LINE, "output/entry.txt");
console.log(LINE);
console.log(`Microwave line saved (${LINE.length} chars).`);
