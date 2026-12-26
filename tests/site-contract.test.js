import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("homepage exposes the WESTLORN identity and core sections", () => {
  assert.match(html, /<title>WESTLORN — Understand more\. See further\.<\/title>/);
  for (const id of ["home", "about", "capabilities", "method", "work", "contact"]) {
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

test("interactive knowledge explorer includes accessible controls", () => {
  for (const stage of ["question", "evidence", "context", "insight", "application"]) {
    assert.match(html, new RegExp(`data-stage=["']${stage}["']`));
    assert.match(html, new RegExp(`data-node=["']${stage}["']`));
  }
  assert.match(html, /aria-live=["']polite["']/);
});

test("social sharing metadata points to an existing artwork asset", () => {
  assert.match(html, /og:image["']\s+content=["']og-image\.svg["']/);
  assert.equal(existsSync(new URL("../og-image.svg", import.meta.url)), true);
});
