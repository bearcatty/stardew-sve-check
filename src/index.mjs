import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '../data/sve-catalog.json');

const catalog = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

export function listNpcs(source) {
  if (!source) return catalog.npcs;
  const q = norm(source);
  return catalog.npcs.filter((n) => norm(n.source) === q);
}

export function findNpc(query) {
  const q = norm(query);
  if (!q) return null;
  return (
    catalog.npcs.find((n) => norm(n.name) === q || norm(n.id) === q) ||
    catalog.npcs.find((n) => norm(n.name).includes(q)) ||
    null
  );
}

export function birthdaysBySeason(season) {
  const q = norm(season);
  return catalog.npcs
    .filter((n) => norm(n.birthdaySeason) === q)
    .sort((a, b) => a.birthdayDay - b.birthdayDay);
}

export function listMonsterGoals() {
  return catalog.monsterGoals;
}

export function findMonsterGoal(query) {
  const q = norm(query);
  if (!q) return null;
  return (
    catalog.monsterGoals.find((g) => norm(g.id) === q || norm(g.name) === q) ||
    catalog.monsterGoals.find((g) => norm(g.name).includes(q) || g.countedEnemies.some((e) => norm(e).includes(q))) ||
    null
  );
}
