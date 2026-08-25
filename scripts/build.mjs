import { access, readFile } from "node:fs/promises";

const requiredFiles = ["index.html", "styles.css"];

await Promise.all(requiredFiles.map((file) => access(new URL(`../${file}`, import.meta.url))));

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
if (!html.includes('href="./styles.css"')) {
  throw new Error("index.html must reference styles.css with a relative path");
}

console.log("Static landing page is ready.");
