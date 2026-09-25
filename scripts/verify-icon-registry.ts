import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}

const iconSource = readFileSync("src/lib/icon.tsx", "utf8");
assert(
  !/import\s*\{\s*icons[,\s}]/.test(iconSource),
  "The full Lucide icon namespace must not be imported",
);
const registryBody =
  iconSource.match(/const iconRegistry:[\s\S]+?=\s*\{([\s\S]+?)\n\};/)?.[1] ?? "";
const registered = new Set(
  [...registryBody.matchAll(/^\s+([A-Za-z][A-Za-z0-9]*)(?::\s*[A-Za-z][A-Za-z0-9]*)?,$/gm)].map(
    (match) => match[1],
  ),
);
assert(registered.size > 0, "The static icon registry could not be read");

const required = new Set(["Circle", "Component"]);
for (const file of sourceFiles("src")) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/\bicon:\s*"([A-Z][A-Za-z0-9]*)"/g))
    if (match[1]) required.add(match[1]);
  for (const match of source.matchAll(/<Icon[\s\S]{0,240}?\bname="([A-Z][A-Za-z0-9]*)"/g))
    if (match[1]) required.add(match[1]);
  for (const expression of source.matchAll(/<Icon[\s\S]{0,240}?\bname=\{([^}]+)\}/g)) {
    for (const match of (expression[1] ?? "").matchAll(/"([A-Z][A-Za-z0-9]*)"/g))
      if (match[1]) required.add(match[1]);
  }
}

const missing = [...required].filter((name) => !registered.has(name)).sort();
assert(missing.length === 0, `Static icon registry is missing: ${missing.join(", ")}`);

console.log(
  `Verified ${registered.size} statically imported icons cover ${required.size} referenced names.`,
);
