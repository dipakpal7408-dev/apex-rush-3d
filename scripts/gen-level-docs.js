/* Generates docs/GAME_DESIGN.md level table from js/levels.js so docs never drift from the code. */
const fs = require('fs'), path = require('path'), L = require('../js/levels.js');
let md = fs.readFileSync(path.join(__dirname, '../docs/GAME_DESIGN.head.md'), 'utf8');
md += '\n## All 100 levels\n\n| Level | World | Lanes | Top speed (km/h) | Length (m) | Traffic gap (m) | Double rows | Damage | Coin goal | Boss |\n|---|---|---|---|---|---|---|---|---|---|\n';
for (let n = 1; n <= 100; n++) { const l = L.get(n);
  md += `| ${n} | ${l.theme.name} | ${l.lanes} | ${Math.round(l.maxSpeed * 3.6)} | ${l.length} | ${l.gap.toFixed(1)} | ${Math.round(l.pair * 100)}% | ${l.damage} | ${l.coinGoal} | ${l.boss ? 'Yes' : ''} |\n`; }
fs.writeFileSync(path.join(__dirname, '../docs/GAME_DESIGN.md'), md); console.log('docs/GAME_DESIGN.md written');
