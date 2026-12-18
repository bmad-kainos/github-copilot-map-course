import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const page = (version) => readFile(new URL(`../dist/presentations/${version}/index.html`, import.meta.url), 'utf8');
const slides = (html) => [...html.matchAll(/<section\b[^>]*data-slide-number="[^"]+"[\s\S]*?<\/section>/g)].map((match) => match[0]);

test('preserves frozen V1 and current V2 slide content, notes, images and ordering', async () => {
  for (const [version, count, hash] of [
    ['v1', 36, '7daf76f49f27bc5178bcaadae1f517d30207a57f525623c9628d0e1886c19b74'],
    ['v2', 56, '0ce9a7ff403bfd776c4ac01db6eac8e0f016bfde9350ed3947c6b687841d535b'],
  ]) {
    const sections = slides(await page(version));
    assert.equal(sections.length, count);
    const digest = createHash('sha256').update(sections.map((section) => section.replace(/\s+/g, '')).join('\n')).digest('hex');
    assert.equal(digest, hash, `${version} differs from its pre-V3 baseline`);
  }
});

test('renders V3 with corrected claims, isolated identity and native worked examples', async () => {
  const html = await page('v3');
  assert.equal(slides(html).length, 56);
  const [cover, agenda] = slides(html);
  assert.match(cover, /class="slide course-cover"/);
  assert.match(cover, /<h1>GitHub Copilot:<br\s*\/?>From Zero to Agent<\/h1>/);
  assert.match(cover, /Course content: all levels/);
  assert.match(agenda, /Your day at a glance/);
  assert.match(html, /data-version="v3"/);
  assert.match(html, /Version 3 · GitHub Copilot MAP course/);
  assert.doesNotMatch(html, /premium-request multipliers/);
  assert.match(html, /they do not apply to inline suggestions/);
  assert.match(html, /attributed paired\/host observations/);
  assert.match(html, /tools: \[read, search\]/);
  assert.match(html, /data-slide-number="good-8"/);
});

test('home recommends V3 while retaining older edition routes', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  for (const version of ['v1', 'v2', 'v3']) assert.match(html, new RegExp(`href="/presentations/${version}/"`));
  assert.match(html, /Version 3 · Recommended/);
  assert.match(html, /Version 3 · Example full-day agenda/);
});

test('places V3 access fallbacks and context-specific notes on the intended slides', async () => {
  const sections = slides(await page('v3'));
  const section = (id) => {
    const result = sections.find((html) => html.includes(`data-slide-number="${id}"`));
    assert.ok(result, `Missing slide ${id}`);
    return result;
  };
  for (const id of ['good-5', 'good-7-skill']) {
    assert.match(section(id), /Kainos GitHub access required\. No access\? Use this slide's example/);
  }
  assert.equal(sections.filter((html) => html.includes("No access? Use this slide's example")).length, 2);
  assert.match(section('orientation-1'), /session target \(harness\)/);
  assert.match(section('orientation-4'), /Demonstrate attaching only the relevant test file/);
  assert.doesNotMatch(section('orientation-4'), /Confirm sign-in|Retained product screenshots/);
  assert.match(section('30'), /keep C1 as cited source evidence/);
});
