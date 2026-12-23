import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const dist = "dist";
const publicDir = "public";

if (!existsSync(join(out, "templates"))) {
  console.error("Next export did not produce out/templates");
  process.exit(1);
}

mkdirSync(dist, { recursive: true });
cpSync(join(out, "templates"), join(dist, "templates"), { recursive: true });

for (const name of ["_next", "sitemap.xml", "robots.txt"]) {
  const from = join(out, name);
  if (existsSync(from)) {
    cpSync(from, join(dist, name), { recursive: true });
  }
}

// Keep the Next-generated sitemap (homepage + /templates/ + every category).
// The old static public/sitemap.xml listed only the homepage and hid all
// template pages from search engines.

console.log("Merged Next SEO pages into dist/templates");
