import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("homepage exposes the WESTLORN identity and core sections", () => {
  assert.match(html, /<title>WESTLORN — Beneath the visible\.<\/title>/);
  for (const id of ["home", "perspective", "disciplines", "method", "outputs", "contact"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `missing #${id} section`);
  }
});

test("all in-page links resolve to an element ID", () => {
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]));
  const links = [...html.matchAll(/href=["']#([^"']+)["']/g)].map(match => match[1]);
  const missing = [...new Set(links.filter(id => !ids.has(id)))];
  assert.deepEqual(missing, []);
});

test("inline JavaScript parses successfully", () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0, "expected an inline script");
  for (const [, source] of scripts) new vm.Script(source);
});

test("primary navigation has a working research destination and no false enquiry promise", () => {
  assert.match(html, /class="nav-contact" href="#disciplines"/);
  assert.match(html, /Explore investigations/);
  assert.doesNotMatch(html, /Make an enquiry/);
  assert.match(html, /explore the questions, methods and disciplines/i);
});

test("interactive knowledge explorer includes accessible controls", () => {
  for (const stage of ["question", "evidence", "context", "insight", "application"]) {
    assert.match(html, new RegExp(`data-stage=["']${stage}["']`));
    assert.match(html, new RegExp(`data-node=["']${stage}["']`));
  }
  assert.match(html, /aria-live=["']polite["']/);
});

test("accessibility preferences and contrast tokens are present", () => {
  assert.match(html, /prefers-reduced-motion:reduce/);
  assert.match(html, /--muted:#666167/);
  assert.match(html, /--rust:#9e442e/);
  assert.match(html, /--rust-on-dark:#e58a68/);
  assert.match(html, /--rust-on-sage:#71321f/);
});

test("social sharing metadata points to an existing artwork asset", () => {
  assert.match(html, /og:image["']\s+content=["']og-image\.svg["']/);
  assert.equal(existsSync(new URL("../og-image.svg", import.meta.url)), true);
});


test("reading progress work is frame-synchronised and covers page lifecycle changes", () => {
  assert.match(html, /window\.requestAnimationFrame/);
  assert.match(html, /window\.addEventListener\("scroll", updateReadingProgress, \{ passive: true \}\)/);
  assert.match(html, /window\.addEventListener\("pageshow", updateReadingProgress\)/);
});

test("mobile navigation supports Escape, focus restoration and desktop breakpoint changes", () => {
  assert.match(html, /event\.key === "Escape"/);
  assert.match(html, /menuButton\.focus\(\)/);
  assert.match(html, /window\.matchMedia\("\(min-width: 701px\)"\)/);
});

test("interactive diagram exposes and updates selected state accessibly", () => {
  assert.match(html, /role="group" aria-label="Interactive cross-section/);
  for (const [stage, selected] of [["question", "true"], ["evidence", "false"], ["context", "false"], ["insight", "false"], ["application", "false"]]) {
    assert.match(html, new RegExp(`data-node=["']${stage}["'][^>]*aria-pressed=["']${selected}["']`));
  }
  assert.match(html, /n\.setAttribute\("aria-pressed",String\(selected\)\)/);
});

test("social metadata identifies WESTLORN and provides a standards-based card type", () => {
  assert.match(html, /property="og:site_name" content="WESTLORN"/);
  assert.match(html, /property="og:locale" content="en_GB"/);
  assert.match(html, /name="twitter:card" content="summary"/);
  assert.match(html, /name="twitter:title"/);
});

test("footer does not imply an unconfigured enquiry channel", () => {
  assert.match(html, /href="#contact">Current focus<\/a>/);
  assert.doesNotMatch(html, /href="#contact">Enquiries<\/a>/);
});


test("progressive reveal content remains visible without JavaScript or when motion is reduced", () => {
  assert.match(html, /\\.reveal\\{opacity:1;transform:none/);
  assert.match(html, /document\\.documentElement\\.classList\\.add\\("reveal-motion"\\)/);
  assert.match(html, /prefers-reduced-motion: reduce/);
});
