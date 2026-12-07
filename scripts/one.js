// Runs the tests for one exercise only.
// Usage: npm run one 03   (or: npm run one objects)
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const wanted = process.argv[2];
const folders = readdirSync("exercises").sort();

if (!wanted) {
  console.log("Tell me which exercise to run, for example: npm run one 03");
  console.log("Exercises:\n  " + folders.join("\n  "));
  process.exit(1);
}

const folder = folders.find((name) => name.startsWith(wanted.padStart(2, "0")) || name.includes(wanted));
if (!folder) {
  console.log(`No exercise matches "${wanted}". Exercises:\n  ` + folders.join("\n  "));
  process.exit(1);
}

const testFiles = readdirSync(join("exercises", folder))
  .filter((file) => file.endsWith(".test.js"))
  .map((file) => join("exercises", folder, file));

console.log(`Running ${folder}\n`);
const result = spawnSync(process.execPath, ["--test", ...testFiles], { stdio: "inherit" });
process.exit(result.status ?? 1);
