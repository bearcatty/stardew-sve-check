#!/usr/bin/env node
import { listNpcs, findNpc, birthdaysBySeason, listMonsterGoals, findMonsterGoal } from '../src/index.mjs';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const clean = args.filter((a) => a !== '--json');
const [cmd, a] = clean;

function usage() {
  console.log(`sve-check - Stardew Valley 1.6 + SVE gift, birthday, and Monster Slayer Hero lookup

Usage:
  sve-check npc <name> [--json]
  sve-check birthdays <spring|summer|fall|winter> [--json]
  sve-check monsters [family_or_enemy] [--json]
  sve-check list [sve|vanilla] [--json]`);
}

if (!cmd || cmd === '-h' || cmd === '--help') {
  usage();
  process.exit(0);
}

if (cmd === 'npc') {
  const n = findNpc(a);
  if (!n) {
    console.error(`NPC not found: ${a || ''}`);
    process.exit(1);
  }
  if (asJson) {
    console.log(JSON.stringify(n, null, 2));
  } else {
    const cap = n.birthdaySeason[0].toUpperCase() + n.birthdaySeason.slice(1);
    console.log(`${n.name} (${n.source.toUpperCase()}, ${n.datable ? 'Datable - 8 Hearts' : 'Non-datable - 10 Hearts'})`);
    console.log(`Birthday    : ${cap} ${n.birthdayDay}`);
    console.log(`Location    : ${n.note}`);
    console.log(`Loved Gifts : ${n.loves.join(', ')}`);
    if (n.universalLoveException) {
      console.log(`Warning     : ${n.universalLoveException}`);
    }
  }
  process.exit(0);
}

if (cmd === 'birthdays') {
  const rows = birthdaysBySeason(a);
  if (!rows.length) {
    console.error(`Unknown season: ${a || ''} (use spring, summer, fall, or winter)`);
    process.exit(1);
  }
  if (asJson) {
    console.log(JSON.stringify(rows, null, 2));
  } else {
    for (const n of rows) {
      console.log(`Day ${String(n.birthdayDay).padStart(2)}  ${n.name.padEnd(12)} [${n.source.padEnd(7)}]  ${n.loves.join(', ')}`);
    }
  }
  process.exit(0);
}

if (cmd === 'monsters') {
  if (a) {
    const g = findMonsterGoal(a);
    if (!g) {
      console.error(`Monster goal not found: ${a}`);
      process.exit(1);
    }
    if (asJson) console.log(JSON.stringify(g, null, 2));
    else {
      console.log(`${g.name}: ${g.target} kills -> Gil Reward: ${g.reward}`);
      console.log(`Counted: ${g.countedEnemies.join(', ')}`);
    }
  } else {
    const all = listMonsterGoals();
    if (asJson) console.log(JSON.stringify(all, null, 2));
    else {
      for (const g of all) {
        console.log(`${g.name.padEnd(14)} ${String(g.target).padStart(4)} kills  -> ${g.reward}`);
      }
    }
  }
  process.exit(0);
}

if (cmd === 'list') {
  const rows = listNpcs(a);
  if (asJson) console.log(JSON.stringify(rows, null, 2));
  else {
    for (const n of rows) {
      console.log(`${n.name.padEnd(12)} ${n.birthdaySeason.padEnd(7)} ${String(n.birthdayDay).padStart(2)}  [${n.source}]`);
    }
  }
  process.exit(0);
}

usage();
process.exit(1);
