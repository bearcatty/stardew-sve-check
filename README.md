# stardew-sve-check

Zero-dependency Node.js CLI and MIT JSON catalog for Stardew Valley 1.6 and Stardew Valley Expanded (SVE): villager birthdays, loved gifts, Universal Love exceptions (including Lance and Sophia), and all 12 Adventurer's Guild Monster Slayer Hero goals with Gil rewards.

Interactive web save checker and full checklists: https://valleymodcheck.com/

## Requirements

- Node.js 18 or newer
- No external npm dependencies

## CLI Usage

```bash
# Look up an SVE or vanilla villager's birthday and loved gifts
node bin/sve-check.mjs npc Lance
node bin/sve-check.mjs npc Sophia --json

# List all birthdays in a season (sorted by day)
node bin/sve-check.mjs birthdays spring
node bin/sve-check.mjs birthdays winter

# List all 12 Monster Slayer Hero goals and Gil rewards
node bin/sve-check.mjs monsters
node bin/sve-check.mjs monsters serpents --json
```

## JavaScript API

```js
import { findNpc, birthdaysBySeason, listMonsterGoals } from './src/index.mjs';

console.log(findNpc('Lance'));
console.log(birthdaysBySeason('winter').length);
console.log(listMonsterGoals().length); // 12
```

## Running Tests

```bash
npm test
```

## License

MIT (see `LICENSE`).
