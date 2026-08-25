import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("landing page presents an accessible hello world message", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /<html lang="ko">/);
  assert.match(html, /<main[^>]*>/);
  assert.match(html, /<h1[^>]*>\s*Hello, world!\s*<\/h1>/);
  assert.match(html, /<meta name="viewport"/);
});

test("landing page uses a relative stylesheet and semantic design tokens", async () => {
  const [html, css] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../styles.css", import.meta.url), "utf8"),
  ]);

  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(css, /:root\s*{/);
  assert.match(css, /--color-background:/);
  assert.match(css, /--text-size-display:/);
  assert.match(css, /--space-page:/);
});
