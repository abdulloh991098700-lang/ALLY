import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const files = ["index.html", "studio.html", "workspace.html"];
let failures = 0;

for (const file of files) {
  const html = readFileSync(resolve(process.cwd(), file), "utf8");
  const scripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)];
  let inlineCount = 0;
  for (const match of scripts) {
    if (/\\bsrc\\s*=/.test(match[1])) continue;
    inlineCount++;
    try {
      // Compile only; never execute user-facing application code in CI.
      new Function(match[2]);
    } catch (error) {
      failures++;
      console.error(file + ": inline script " + inlineCount + " has a syntax error");
      console.error(error.message);
    }
  }
  if (!inlineCount) {
    failures++;
    console.error(file + ": no inline application script found");
  } else if (failures === 0) {
    console.log(file + ": " + inlineCount + " inline script(s) parsed");
  }
}

if (failures) process.exit(1);
console.log("ALLY HTML script syntax checks passed.");
