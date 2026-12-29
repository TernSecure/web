// Fails when a built page links to an internal page or heading that does not exist.
// It reads the output of `next build`, so it sees every link the site renders:
// MDX, cards, shared partials, the docs sidebar and the home page.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const appDir = path.join(root, ".next/server/app");
const publicDir = path.join(root, "public");
const origin = "http://internal.invalid";

if (!existsSync(appDir)) {
  console.error("No build output found. Run `pnpm build` first.");
  process.exit(1);
}

const files = readdirSync(appDir, { recursive: true }).map((file) =>
  file.split(path.sep).join("/")
);

const decode = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const matches = (text, regex) => [...text.matchAll(regex)].map((m) => m[1]);

// URL path -> the ids on that page, and the links it contains
const pages = new Map();
for (const file of files) {
  if (!file.endsWith(".html") || file.startsWith("_")) continue;

  const name = file.slice(0, -".html".length);
  const html = readFileSync(path.join(appDir, file), "utf8");
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const links = new Set(
    matches(markup, /<a\b[^>]*?\shref="([^"]*)"/g).map(decode)
  );

  // Closed sidebar folders are not in the HTML, but their links are in the data
  // the page sends to the browser.
  const rscFile = path.join(appDir, `${name}.rsc`);
  if (existsSync(rscFile)) {
    const rsc = readFileSync(rscFile, "utf8");
    const sdks = new Set(matches(rsc, /"sdk":"([^"]+)"/g));
    for (const url of matches(rsc, /"(?:href|url)":"([/#.][^"]*)"/g)) {
      if (url.startsWith("/_next/")) continue;
      if (!url.includes("${sdk}")) links.add(url);
      else for (const sdk of sdks) links.add(url.replaceAll("${sdk}", sdk));
    }
  }

  pages.set(name === "index" ? "/" : `/${name}`, {
    ids: new Set(matches(markup, /\sid="([^"]*)"/g).map(decode)),
    links,
  });
}

if (pages.size === 0) {
  console.error("The build output has no pages, so no link was checked.");
  process.exit(1);
}

// Route handlers and metadata files, such as /llms-full.txt and /favicon.ico
const routes = new Set(
  files
    .filter((file) => file.endsWith("/route.js"))
    .map((file) => `/${file.slice(0, -"/route.js".length)}`)
);

function findProblem(url) {
  const pathname = decodeURIComponent(url.pathname)
    .replace(/(.)\/$/, "$1")
    // proxy.ts serves the docs of a product at /docs/<product> too
    .replace(/^\/docs(?=\/)/, "");
  const page = pages.get(pathname);
  if (!page) {
    const found =
      routes.has(pathname) || existsSync(path.join(publicDir, pathname));
    return found ? null : "page not found";
  }
  const id = decodeURIComponent(url.hash.slice(1));
  return id && id !== "top" && !page.ids.has(id) ? "heading not found" : null;
}

// Group by link: a broken sidebar link is on every docs page
const broken = new Map();
let checked = 0;
for (const [from, { links }] of pages) {
  for (const link of links) {
    const url = new URL(link, origin + from);
    if (url.origin !== origin) continue;
    checked++;
    const problem = findProblem(url);
    if (!problem) continue;
    const key = `${link} (${problem})`;
    broken.set(key, [...(broken.get(key) ?? []), from]);
  }
}

if (broken.size > 0) {
  console.error(`${broken.size} broken internal links:\n`);
  for (const [link, from] of broken) {
    const more = from.length > 3 ? ` and ${from.length - 3} more pages` : "";
    console.error(`  ${link}\n    on ${from.slice(0, 3).join(", ")}${more}`);
  }
  process.exit(1);
}

console.log(`${checked} internal links on ${pages.size} pages are valid.`);
