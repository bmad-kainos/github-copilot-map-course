import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakSlides } from '../src/data/break-slides.mjs';
import { slideContext, slideLevel } from '../src/data/slide-context.mjs';

test('maps each session to its course difficulty', () => {
  assert.deepEqual([1, 4, 5, 16, 17, 25, 26, 31, 32, 36].map(slideLevel),
    ['all', 'all', 'beginner', 'beginner', 'intermediate', 'intermediate', 'advanced', 'advanced', 'all', 'all']);
  assert.throws(() => slideLevel(37), /Unknown slide/);
});

test('labels worked examples with their session and exercise', () => {
  assert.equal(slideContext(9, true), 'Session 2 · Effective prompting · Exercise 2 · Worked example');
  assert.equal(slideContext(30, true), 'Session 8 · Custom agents · Exercise 8 · Worked example');
  assert.throws(() => slideContext(37), /Unknown slide/);
});

test('places agenda breaks with their next session and rejects ambiguous positions', () => {
  const items = [
    { title: 'Break', type: 'break', minutes: 15, afterSlide: 10 },
    { title: 'Next session', minutes: 45 },
  ];
  assert.deepEqual(breakSlides(items, 36), [{ item: items[0], next: 'Next session' }]);
  assert.throws(() => breakSlides([{ ...items[0], afterSlide: 0 }, items[1]], 36), /afterSlide/);
  assert.throws(() => breakSlides([items[0]], 36), /Missing session/);
  assert.throws(() => breakSlides([...items, items[0], items[1]], 36), /Multiple agenda breaks/);
});
