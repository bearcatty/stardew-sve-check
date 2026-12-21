import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listNpcs, findNpc, birthdaysBySeason, listMonsterGoals, findMonsterGoal } from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, '../bin/sve-check.mjs');

test('catalog contains 47 NPCs (34 vanilla + 13 SVE) and 12 Monster Slayer goals', () => {
  assert.equal(listNpcs().length, 47);
  assert.equal(listNpcs('vanilla').length, 34);
  assert.equal(listNpcs('sve').length, 13);
  assert.equal(listMonsterGoals().length, 12);
});

test('Lance (Spring 8, Universal Loves warning) and Sophia (Winter 27) specs are exact', () => {
  const lance = findNpc('Lance');
  assert.equal(lance.birthdaySeason, 'spring');
  assert.equal(lance.birthdayDay, 8);
  assert.equal(lance.universalLovesWork, false);
  assert.ok(lance.loves.includes('Tropical Curry'));

  const sophia = findNpc('Sophia');
  assert.equal(sophia.birthdaySeason, 'winter');
  assert.equal(sophia.birthdayDay, 27);
  assert.ok(sophia.loves.includes('Fairy Rose'));

  const spring = birthdaysBySeason('spring');
  assert.ok(spring.some((n) => n.name === 'Lance' && n.birthdayDay === 8));
});

test('Monster Slayer Hero 1.6 Cave Insects target (80) and CLI JSON work', () => {
  const insects = findMonsterGoal('insects');
  assert.equal(insects.target, 80);
  assert.equal(insects.reward, 'Insect Head');

  const dust = findMonsterGoal('dust');
  assert.equal(dust.target, 500);
  assert.equal(dust.reward, "Burglar's Ring");

  const out = JSON.parse(execFileSync(process.execPath, [BIN, 'npc', 'Lance', '--json'], { encoding: 'utf8' }));
  assert.equal(out.birthdaySeason, 'spring');
  assert.equal(out.birthdayDay, 8);
});
