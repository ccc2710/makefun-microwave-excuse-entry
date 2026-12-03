import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I spun your soup for 3 minutes. The plate is lava, the soup is ice, and my contract says plates only.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Microwave line must be 1-280 characters, got ${entry.length}.`);
}

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the microwave line (${entry.length} chars).`);

// The Microwave's Best Excuse — make.fun entry, one line.
