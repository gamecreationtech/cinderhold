// Cinderhold game data: items, affixes, legendary powers, skills, enemies, buildings.
export const RAR = [{ n: 'Common', c: '#cfc7b6', m: 1, rgb: [.8, .76, .68] }, { n: 'Rare', c: '#6aa8ff', m: 1.15, rgb: [.3, .55, 1] }, { n: 'Epic', c: '#c17bff', m: 1.3, rgb: [.65, .3, 1] }, { n: 'Legendary', c: '#ff9a2e', m: 1.55, rgb: [1, .5, .1] }, { n: 'Artifact', c: '#ff9ae0', m: 1.55, rgb: [1, .4, .8] }, { n: 'Set', c: '#1fe5cf', m: 1.55, rgb: [.1, 1, .85] }, { n: 'Town Set', c: '#86e05a', m: 1.3, rgb: [.3, 1, .2] }];
// the Adventure mode is hidden everywhere while multiplayer is being made. Set this to true to bring it back; saved Adventure heroes are kept
export const ADVENTURE = false;
// one Core (class item) and four trinket places; any trinket fits any place
export const SLOTS = [['core', 'Core'], ['t1', 'Trinket'], ['t2', 'Trinket'], ['t3', 'Trinket'], ['t4', 'Trinket']], TS = ['t1', 't2', 't3', 't4'];
// damage values are at level 1 and grow 10% per level
export const BASES = {
  pistol: { slot: 'core', cls: 'test', gun: 1, name: 'Flintlock Pistol', dmg: 11, rate: 3, cost: 6, speed: 26, spread: .03, n: 1, pierce: 0, range: 11, starter: 1 },
  revolver: { slot: 'core', cls: 'test', gun: 1, name: 'Steam Revolver', dmg: 16, rate: 4.4, cost: 7, speed: 30, spread: .04, n: 1, pierce: 0, range: 12 },
  rifle: { slot: 'core', cls: 'test', gun: 1, name: 'Lever Rifle', dmg: 42, rate: 1.6, cost: 12, speed: 46, spread: .005, n: 1, pierce: 2, range: 18, heavy: 1, kb: 3 },
  blunder: { slot: 'core', cls: 'test', gun: 1, name: 'Blunderbuss', dmg: 15, rate: 1.05, cost: 19, speed: 25, spread: .34, n: 8, pierce: 0, range: 7.5, heavy: 1, kb: 5 },
  harpoon: { slot: 'core', cls: 'test', gun: 1, name: 'Harpoon Gun', dmg: 78, rate: .85, cost: 22, speed: 24, spread: 0, n: 1, pierce: 5, range: 17, heavy: 1, kb: 8 },
  tesla: { slot: 'core', cls: 'test', gun: 1, name: 'Tesla Cannon', dmg: 21, rate: 3.2, cost: 9, chain: 3, range: 9.5, kind: 'arc' },
  flamer: { slot: 'core', cls: 'test', gun: 1, name: 'Flamethrower', dmg: 7.4, rate: 11, cost: 3.1, range: 6.4, kind: 'flame' },
  gatling: { slot: 'core', cls: 'test', gun: 1, name: 'Gatling Gun', dmg: 12.5, rate: 10, cost: 4.1, speed: 32, spread: .085, n: 1, pierce: 0, range: 12, spin: 1 },
  cog: { slot: 't', name: 'Gear Charm' }, lucky: { slot: 't', name: 'Lucky Clover' }, goggles: { slot: 't', name: 'Marksman\u2019s Monocle' }, gloves: { slot: 't', name: 'Pocket Watch' }, coil: { slot: 't', name: 'Tesla Coil' },
  helm: { slot: 't', name: 'Ember Flask' }, weave: { slot: 't', name: 'Storm Vial' }, valve: { slot: 't', name: 'Pressure Valve' }, heart: { slot: 't', name: 'Clockwork Heart' }, cuirass: { slot: 't', name: 'Boiler Plate' },
  greaves: { slot: 't', name: 'Iron Padlock' }, duster: { slot: 't', name: 'Hound Fang' }, boots: { slot: 't', name: 'Runner\u2019s Compass' }, gauntlet: { slot: 't', name: 'Miner\u2019s Charm' }, hat: { slot: 't', name: 'Captain\u2019s Whistle' },
  t_crown: { slot: 't', name: 'Broken Crown' }, t_sand: { slot: 't', name: 'Sand Timer' }, t_anchor: { slot: 't', name: 'Lead Anchor' }, t_skull: { slot: 't', name: 'Skull Token' }, t_dice: { slot: 't', name: 'Loaded Dice' },
  c_s0: { slot: 'core', cls: 'scrap', name: 'Old Spring', imp: 'summon', iv: 12, starter: 1, ic: 'art_s0' }, c_s1: { slot: 'core', cls: 'scrap', name: 'Spare Arm', imp: 'dmg', iv: 14, ic: 'art_s1' }, c_s2: { slot: 'core', cls: 'scrap', name: 'Engine Block', imp: 'summon', iv: 20, ic: 'art_s2' }, c_s3: { slot: 'core', cls: 'scrap', name: 'Mixer Valve', imp: 'summon', iv: 20, ic: 'art_s3' }, c_s4: { slot: 'core', cls: 'scrap', name: 'Captain\u2019s Seat', imp: 'dmg', iv: 14, ic: 'art_s4' },
  c_i0: { slot: 'core', cls: 'illus', name: 'Empty Bowl', imp: 'dmg', iv: 10, starter: 1, ic: 'art_i0' }, c_i1: { slot: 'core', cls: 'illus', name: 'Black Candle', imp: 'dmg', iv: 14, ic: 'art_i1' }, c_i2: { slot: 'core', cls: 'illus', name: 'Paper Doll', imp: 'cdr', iv: 11, ic: 'art_i2' }, c_i3: { slot: 'core', cls: 'illus', name: 'Cracked Mask', imp: 'dmg', iv: 14, ic: 'art_i3' }, c_i4: { slot: 'core', cls: 'illus', name: 'Baby Tooth', imp: 'dmg', iv: 14, ic: 'art_i4' },
  c_h0: { slot: 'core', cls: 'hive', name: 'Old Smoker', imp: 'summon', iv: 12, starter: 1, ic: 'art_h0' }, c_h1: { slot: 'core', cls: 'hive', name: 'Queen Cell', imp: 'summon', iv: 20, ic: 'art_h1' }, c_h2: { slot: 'core', cls: 'hive', name: 'Venom Sac', imp: 'dmg', iv: 14, ic: 'art_h2' }, c_h3: { slot: 'core', cls: 'hive', name: 'Wax Press', imp: 'cdr', iv: 11, ic: 'art_h3' }, c_h4: { slot: 'core', cls: 'hive', name: 'Royal Crown', imp: 'dmg', iv: 14, ic: 'art_h4' },
  // class Cores: iv is the main bonus at level 1. The first of each class is the one you start with.
  c_l0: { slot: 'core', cls: 'lamp', name: 'Pilot Flame', imp: 'crit', iv: 10, starter: 1 }, c_l1: { slot: 'core', cls: 'lamp', name: 'Black Candle', imp: 'dmg', iv: 14 }, c_l2: { slot: 'core', cls: 'lamp', name: 'New Moon', imp: 'crit', iv: 11 }, c_l3: { slot: 'core', cls: 'lamp', name: 'Twin Flame', imp: 'cdmg', iv: 28 }, c_l4: { slot: 'core', cls: 'lamp', name: 'Golden Oil', imp: 'dmg', iv: 14 },
  c_j0: { slot: 'core', cls: 'jack', name: 'Flint Striker', imp: 'dmg', iv: 10, starter: 1 }, c_j1: { slot: 'core', cls: 'jack', name: 'Double Load', imp: 'aspd', iv: 10 }, c_j2: { slot: 'core', cls: 'jack', name: 'Slow Match', imp: 'sdmg', iv: 20 }, c_j3: { slot: 'core', cls: 'jack', name: 'Recoil Piston', imp: 'sdmg', iv: 20 }, c_j4: { slot: 'core', cls: 'jack', name: 'Iron Feather', imp: 'dmg', iv: 14 },
  c_r0: { slot: 'core', cls: 'bell', name: 'Cracked Bell', imp: 'cdr', iv: 10, starter: 1 }, c_r1: { slot: 'core', cls: 'bell', name: 'Cathedral Bell', imp: 'dmg', iv: 14 }, c_r2: { slot: 'core', cls: 'bell', name: 'Tuning Fork', imp: 'dmg', iv: 14 }, c_r3: { slot: 'core', cls: 'bell', name: 'Mainspring', imp: 'cdr', iv: 11 }, c_r4: { slot: 'core', cls: 'bell', name: 'Winding Key', imp: 'dmg', iv: 14 },
  c_b0: { slot: 'core', cls: 'boiler', name: 'Iron Gasket', imp: 'dred', iv: 10, starter: 1 }, c_b1: { slot: 'core', cls: 'boiler', name: 'Furnace Grate', imp: 'dmg', iv: 14 }, c_b2: { slot: 'core', cls: 'boiler', name: 'Pressure Gauge', imp: 'dred', iv: 11 }, c_b3: { slot: 'core', cls: 'boiler', name: 'Molten Heart', imp: 'dmg', iv: 14 }, c_b4: { slot: 'core', cls: 'boiler', name: 'Iron Lungs', imp: 'hpp', iv: 14 },
};
// built-in melee weapon of every class; it grows with the player's level
export const ARM = { slot: 'melee', name: 'Wrench', dmg: 16, cd: .5, range: 2.1, arc: 1.05, kb: 4, harvest: { wood: 1.5, stone: 1.5, iron: 1.3 } };
export const STARTER = { test: 'pistol', boiler: 'c_b0', bell: 'c_r0', jack: 'c_j0', lamp: 'c_l0', scrap: 'c_s0', hive: 'c_h0', illus: 'c_i0' };
// n name, t text, v value at level 1 and at level 100 (Common, average roll). dmg is only the main bonus of some Cores.
export const AFFIX = {
  hp: { n: 'Max life', t: '+{} life', v: [20, 170] },
  hpp: { n: 'Max life %', t: '+{}% life', v: [8, 15] },
  dred: { n: 'Damage reduced', t: '-{}% damage taken', v: [4, 8] },
  mred: { n: 'Melee damage reduced', t: '-{}% melee damage taken', v: [7, 13] },
  rred: { n: 'Ranged damage reduced', t: '-{}% ranged damage taken', v: [7, 13] },
  ccr: { n: 'Crowd control reduction', t: '-{}% slow, stun and root time', v: [12, 24] },
  mag: { n: 'Better loot chance', t: '+{}% chance of rarer loot', v: [15, 35] },
  more: { n: 'More loot', t: '+{}% more item drops', v: [10, 30] },
  corec: { n: 'Core drop chance', t: '+{}% Core drop chance', v: [2, 6] },
  bdmg: { n: 'Basic attack damage', t: '+{}% basic attack damage', v: [12, 45] },
  sdmg: { n: 'Spell damage', t: '+{}% spell damage', v: [12, 45] },
  boss: { n: 'Boss damage', t: '+{}% damage to bosses', v: [15, 45] },
  aoe: { n: 'Spell area', t: '+{}% spell area', v: [8, 15] },
  dur: { n: 'Spell duration', t: '+{}% spell duration', v: [9, 17] },
  cdr: { n: 'Cooldown reduction', t: '-{}% spell cooldowns', v: [6, 10] },
  loh: { n: 'Life per hit', t: '+{} life per basic attack hit', v: [1.5, 12] },
  lok: { n: 'Life per kill', t: '+{} life per kill', v: [4, 40] },
  crit: { n: 'Critical chance', t: '+{}% critical chance', v: [5, 10] },
  cdmg: { n: 'Critical damage', t: '+{}% critical damage', v: [20, 55] },
  move: { n: 'Move speed', t: '+{}% move speed', v: [4, 7] },
  aspd: { n: 'Basic attack speed', t: '+{}% basic attack speed', v: [7, 13] },
  regen: { n: 'Class power', t: '+{}% steam refill', v: [12, 25] },
  hreg: { n: 'Life regeneration', t: '+{} life per second', v: [1, 10] },
  thorns: { n: 'Thorns', t: '+{} damage to attackers', v: [10, 130] },
  gather: { n: 'Gathering', t: '+{}% resources gathered', v: [20, 55] },
  merc: { n: 'Mercenary damage', t: '+{}% mercenary damage', v: [15, 55] },
  summon: { n: 'Summon damage', t: '+{}% summon damage', v: [20, 75] },
  // only for the two summoner classes (and on Dead Beat)
  sas: { n: 'Summon attack speed', t: '+{}% attack speed for summons', v: [7, 13], sum: 1 },
  smv: { n: 'Summon move speed', t: '+{}% move speed for summons', v: [6, 11], sum: 1 },
  // only on Artifacts
  barc: { n: 'Basic attack arc', t: '+{}% basic attack arc', v: [8, 15], art: 1 },
  brng: { n: 'Basic attack range', t: '+{}% basic attack range', v: [8, 15], art: 1 },
  dmg: { n: 'All damage', t: '+{}% damage', v: [10, 25] },
};
/* ================= damage types and what they can cause =================
   every hit has one type (or none). c = color of the numbers, ef = the effects this type can cause */
export const TY = {
  phys: { n: 'Physical', c: '#fff4dd', ef: ['bleed'] }, fire: { n: 'Fire', c: '#ff8f3d', ef: ['burn'] }, cold: { n: 'Cold', c: '#86d4ff', ef: ['slow', 'freeze'] },
  light: { n: 'Lightning', c: '#fff36b', ef: ['silence', 'stun'] }, pois: { n: 'Poison', c: '#a9dc3a', ef: ['tox'] }, shad: { n: 'Shadow', c: '#c78bff', ef: ['dark'] },
}, TYK = Object.keys(TY);
// ch = base chance in %, t = seconds, dot = part of the hit done over that time, k = strength in %
export const EF = {
  bleed: { n: 'Bleeding', ty: 'phys', ch: 5, t: 4, dot: .5, c: '#ff6a5e' }, burn: { n: 'Burning', ty: 'fire', ch: 5, t: 6, dot: .5, c: '#ff8f3d' }, tox: { n: 'Toxicity', ty: 'pois', ch: 5, t: 10, dot: .5, c: '#a9dc3a' },
  slow: { n: 'Slow', ty: 'cold', ch: 5, t: 3, k: 30, c: '#86d4ff' }, freeze: { n: 'Freeze', ty: 'cold', ch: 3, t: 2, c: '#c8f0ff' }, silence: { n: 'Silence', ty: 'light', ch: 5, t: 2, c: '#fff36b' }, stun: { n: 'Stun', ty: 'light', ch: 3, t: 1, c: '#fff36b' },
  dark: { n: 'Darkness', ty: 'shad', ch: 10, k: 2, cap: 50, c: '#c78bff' },
}, EFK = Object.keys(EF), BOSS_CC = .75;
// their item stats. ty: a trinket only has stats of one type
for (const k of TYK) AFFIX['d_' + k] = { n: TY[k].n + ' damage', t: `+{}% ${TY[k].n} damage`, v: [12, 45], ty: k };
for (const k of EFK) { const e = EF[k], ty = e.ty;
  AFFIX['c_' + k] = { n: e.n + ' chance', t: `+{}% chance to cause ${e.n}`, v: k === 'dark' ? [4, 14] : e.ch === 3 ? [1, 3.2] : [2, 6.5], ty };
  if (e.t) AFFIX['t_' + k] = { n: e.n + ' duration', t: `+{}% ${e.n} duration`, v: [10, 24], ty };
  if (e.dot) { AFFIX['x_' + k] = { n: e.n + ' damage', t: `+{}% ${e.n} damage`, v: [20, 70], ty }; AFFIX['s_' + k] = { n: e.n + ' stacks', t: `+{} ${e.n} stack`, v: [1, 1], int: 1, ty }; }
  if (e.k) AFFIX['w_' + k] = k === 'dark' ? { n: 'Darkness life', t: '+{}% Darkness life limit', v: [1.2, 4], ty } : { n: 'Slow strength', t: '+{}% Slow strength', v: [4, 11], ty }; }
// which types drop for a class, and how often one comes compared to the others
export const TYW = { test: { phys: 1, fire: 1, light: 1 }, boiler: { fire: 6, phys: 3, shad: 1 }, bell: { light: 6, phys: 3, cold: 2, shad: 1 }, jack: { phys: 1, fire: 1 }, lamp: { shad: 6, phys: 3, fire: 1 }, scrap: { phys: 3, cold: 3, pois: 3 }, hive: { pois: 8, phys: 2 }, illus: { shad: 9, fire: 1, cold: 1 } };
// the type of every spell; the second part is for a path that changes it (null: no damage, no type)
export const SPT = {
  vent: ['fire'], schain: ['fire', { 0: 'phys', 1: 'phys' }], swallow: ['fire', { 2: 'phys' }], belch: ['fire'], geyser: ['fire'], potato: ['fire'], forge: ['fire', { 2: null }], melt: ['fire'],
  shackle: ['light', { 2: 'cold' }], toll: ['light', { 0: 'shad', 1: 'cold' }], hour: [null, { 0: 'light', 2: 'light' }], hush: [null], rewind: ['light', { 1: 'cold' }], slowd: [null], brope: ['phys'], bdrop: ['phys'],
  legs: ['phys'], kickb: ['phys', { 2: 'fire' }], ptrail: ['fire'], skysh: ['phys', { 0: 'fire' }], lastb: [null, { 0: 'fire' }],
  wthrow: ['phys'], wake: ['phys'], fluid: ['phys'], parts: ['phys'], aboard: ['phys'], magnet: ['phys'], swap: ['phys'], roller: ['phys'], umbr: ['phys'], // Big Tom does the damage of the fluid that is in him, see tomTy in game.js
  whisp: ['shad'], boo: ['shad'], paper: ['shad'], panic: ['shad'], sheep: ['shad'], wface: ['shad'], dream: ['shad'], room: ['shad'], realme: ['shad'], nboo: ['shad'], nbad: ['shad'], nstay: [null],
  stingr: ['phys'], swarm: ['pois'], wshell: [null, { 0: 'pois', 1: 'pois' }], hnest: ['pois'], hqueen: ['pois'],
  thrust: ['phys'], snuff: [null, { 2: 'shad' }], wick: ['shad'], flashp: [null, { 2: 'shad' }], blkout: [null, { 0: 'shad', 1: 'fire' }],
};
// what every class gets back for spells that can no longer crit, at level 100
export const SPX = { test: .3, boiler: .4, bell: .35, jack: .35, lamp: .5, scrap: .4, hive: .4, illus: .4 };
export const OIL_SHAD = 30; // % more Shadow damage at full oil
// how many stats an item has at its level; from level 100 a stat can rarely come twice
export const ITEM_MAX = 100, STATS_AT = [[100, 7], [70, 6], [50, 5], [30, 4], [20, 3], [10, 2], [1, 1]], statsAt = l => STATS_AT.find(q => l >= q[0])[1], DOUBLE = .075, DBL_MORE = .35, DBL_AT = [[20, 2], [40, 3], [60, 4], [80, 5], [100, 6], [150, 7]];
// stats a class cannot use never roll for it
export const NO_USE = { test: [], boiler: ['summon'], bell: [], jack: ['summon'], lamp: [], scrap: [], hive: [], illus: [] }, SUMC = ['scrap', 'hive']; // SUMC: the classes that live from their summons
// ---- Big Tom ---- hp: his life compared to yours, dead: seconds until you can wake him again, grow: how much each kill gives, up to cap; light: more damage without fluid. T: seconds for one attack, hit: when in the attack it lands, m: damage, r: reach or size of the blast
export const TOM = { hp: 3, dead: 10, grow: .01, cap: .5, light: .2, reg: .01, up: .12, ab: 1.4, ef: 3, reach: 12,
  wp: [{ k: 'hammer', n: 'Hammer', T: 1.7, hit: .56, m: 3.3, r: 2.3, d: 2.1, stun: .6 }, { k: 'bardiche', n: 'Bardiche', T: 1.1, hit: .5, m: 1.8, r: 3.3, arc: 1.5 }, { k: 'cannon', n: 'Cannon', T: 1.35, hit: .22, m: 2.1, r: 1.7, d: 7 }],
  fl: [{ n: 'Empty', ty: 'phys' }, { n: 'Cold', ty: 'cold' }, { n: 'Poison', ty: 'pois' }, { n: 'Cold and Poison', ty: 'pois' }] };
// ---- the wasps ---- max: how many, every: seconds for a new one, m: damage of one sting, T: seconds between two stings
export const HIVE = { max: 20, every: 1.6, m: .17, T: 1, reach: 9, queen: 10 };
// What Hank and Angry Hank drop. Mustache Fluid: what you have when your life is almost gone. Hank's Mustache: what every kill in a wave gives, up to max kills. boss = how many kills a boss counts for
export const HSTA = { small: .5, move: .4, evade: .3, max: 100, boss: 10, size: .006, hp: .01, red: .002 };
export const POWERS = {
  revolver: ['Widowmaker', 'Every 5th shot is an explosive round.'], pistol: ['Widowmaker', ''], rifle: ['The Long Goodbye', 'Critical hits ricochet to two more monsters.'], blunder: ['Old Thunder', 'Monsters killed by it explode.'], harpoon: ['Ahab\u2019s Grudge', 'Never stops piercing, and drags monsters along.'], tesla: ['Tempest Coil', 'Lightning jumps to 4 more monsters.'], flamer: ['Dragon\u2019s Throat', 'Sets the ground on fire.'], gatling: ['The Last Argument', 'No spin-up. Damage climbs up to +60% while firing.'],
  hat: ['The Ringmaster', 'Mercenaries attack 40% faster.'], goggles: ['Clockmaker\u2019s Eye', 'Critical hits refill 6 steam.'], helm: ['Bottled Inferno', 'Enemies near you catch fire and take {{60|burn}}.'], duster: ['Fang of the Smogwalker', 'After taking a hit, gain +35% move speed for 2 seconds.'], weave: ['Storm in a Bottle', 'Lightning strikes a nearby enemy every 1.5 seconds for {{200|storm}}.'], cuirass: ['Boilermaster\u2019s Plate', 'Dropping below 35% life releases a steam blast that does {{250|plate}} (every 15s).'],
  gloves: ['The Stopped Hour', 'Spells recharge 25% faster.'], gauntlet: ['Hand of Industry', 'Gathering is twice as fast.'], boots: ['Hellwalker\u2019s Compass', 'Leave a trail of fire behind you that does {{140|zone}}.'], greaves: ['The Immovable', 'Take 20% less damage while standing still.'], cog: ['Heart of the Engine', '+20% damage while above half steam.'], valve: ['Endless Pressure', 'Kills refill 12 steam.'], lucky: ['The Thirteenth Leaf', 'Monsters drop twice as many items.'], heart: ['Second Heart', 'Once per wave, survive a killing blow at 40% life.'], t_blade: ['The Last Word', 'Every 5th basic attack hit does double damage: {{200|hit}}.'], t_shells: ['Last Round', 'Every 5th basic attack hit does double damage: {{200|hit}}.'], t_crown: ['Kingslayer', 'Bosses do 20% less damage to you.'], t_horn: ['The Loudest Voice', 'Every spell also sends a shockwave around you that does {{80|wave}}.'], t_sand: ['Borrowed Time', 'Casting a spell makes you 35% faster for 2 seconds.'], t_shield: ['The Unbroken', 'Blocks one melee hit every 8 seconds.'], t_bullet: ['Miss Fortune', '25% of shots that hit you do nothing.'], t_anchor: ['Dead Weight', 'After a slow, stun or root you are immune to them for 5 seconds.'], t_burr: ['Bed of Nails', 'Monsters that hit you up close are stunned for half a second.'], t_skull: ['Grave Robber', 'Kills have a 10% chance to heal 15% of your life.'], t_moss: ['Green Mercy', 'Regeneration is doubled while you are below half life.'], t_dice: ['Snake Eyes', 'Bosses and elites drop one more item.'], coil: ['Perpetual Motion', 'Casting a spell has a 30% chance to reset its cooldown.'],
  t_fluid: ['Mustache Fluid', `The less life you have, the smaller you get. You run up to ${Math.round(HSTA.move * 100)}% faster and evade up to ${Math.round(HSTA.evade * 100)}% of all hits.`],
  c_s1: ['Spare Arm', 'Big Tom\u2019s attacks have a 25% chance to hit a second time.'], c_s2: ['Engine Block', 'Big Tom has 50% more life and repairs himself three times as fast.'], c_s3: ['Mixer Valve', 'After Switch Fluid or Spare Parts, Big Tom attacks 40% faster for 5 seconds.'], c_s4: ['Captain\u2019s Seat', 'All Aboard lasts 5 seconds longer, and you do 20% more damage inside.'],
  c_i1: ['Black Candle', 'Fear lasts 1.5 seconds longer.'], c_i2: ['Paper Doll', 'The paper copy stays 2 seconds longer, and it bursts for 50% more damage.'], c_i3: ['Cracked Mask', 'The copy that Never There makes explodes for 200% spell damage when it disappears.'], c_i4: ['Baby Tooth', 'The Real Me lasts 5 seconds longer, and every bite heals twice as much.'],
  c_h1: ['Queen Cell', 'You can have 5 more wasps.'], c_h2: ['Venom Sac', 'Your wasps cause Toxicity twice as often.'], c_h3: ['Wax Press', 'Wax Shell does not use up any wasps.'], c_h4: ['Royal Crown', 'The Queen stays 5 seconds longer and does 30% more damage.'],
  c_l1: ['Black Candle', 'Snuff is 30% wider and lasts 3 seconds longer.'], c_l2: ['New Moon', 'Each kill during Blackout makes it last 1 second longer, up to 6.'], c_l3: ['Twin Flame', 'Thrusts from the dark stab a second time for {{40|twin}}.'], c_l4: ['Golden Oil', 'Your oil never drops below half.'],
  c_j1: ['Double Load', '2 more shots before a reload.'], c_j2: ['Slow Match', 'Powder Trail burns twice as long.'], c_j3: ['Recoil Piston', 'Kickback is ready twice as fast.'], c_j4: ['Iron Feather', 'The flight bonus grows 50% faster and goes up to +150%.'],
  c_r1: ['Cathedral Bell', 'Toll rings a second time for {{60|toll2}}.'], c_r2: ['Tuning Fork', 'Your bell also marks monsters within 3m of the ones you hit.'], c_r3: ['Mainspring', 'When a marked monster dies, every spell gets 1 second back, not just one.'], c_r4: ['Winding Key', 'Rewind also takes the monster closest to your target.'],
  c_b1: ['Furnace Grate', 'Vent leaves you 40% of your Heat.'], c_b2: ['Pressure Gauge', 'Full Heat protects you 10% more.'], c_b3: ['Molten Heart', 'Forgeskin explodes for double damage, at least {{100|forge}} (Thick Crust: 50% more shield), and heals 15% of your life.'], c_b4: ['Iron Lungs', 'Lava Belch makes its puddle 30% wider, and the lava stays 3 seconds longer.'],
};
export const PREF = ['Grim', 'Sooty', 'Riveted', 'Boiling', 'Ashen', 'Brazen', 'Cursed', 'Whirring', 'Scalding', 'Hollow', 'Gilded', 'Vile'], SUFF = ['of the Furnace', 'of Cinders', 'of the Black Guild', 'of Broken Clocks', 'of the Smog', 'of Rust', 'of the Deep Works', 'of Ruin', 'of the Tenth Bell', 'of Iron Prayers'];
// a trinket's look means nothing: its stats, and the power of a Legendary one, are all random
export const TPOW = ['cog', 'lucky', 'goggles', 'gloves', 'coil', 'helm', 'weave', 'valve', 'heart', 'cuirass', 'greaves', 'duster', 'boots', 'gauntlet', 'hat', 't_blade', 't_shells', 't_crown', 't_horn', 't_sand', 't_shield', 't_bullet', 't_anchor', 't_burr', 't_skull', 't_moss', 't_dice'];
export const RECIPES = [
  { b: 'revolver', at: 'workshop', cost: { wood: 15, iron: 10 } }, { b: 'rifle', at: 'workshop', cost: { wood: 30, iron: 25 } }, { b: 'blunder', at: 'workshop', cost: { wood: 25, stone: 10, iron: 30 } }, { b: 'harpoon', at: 'workshop', cost: { wood: 35, iron: 45 } },
  { b: 'gatling', at: 'workshop', cost: { wood: 20, iron: 60 }, lvl: 4 }, { b: 'flamer', at: 'workshop', cost: { stone: 20, iron: 50 }, lvl: 3 }, { b: 'tesla', at: 'workshop', cost: { stone: 25, iron: 55 }, lvl: 5 }, { b: 'c_l1', at: 'workshop', cost: { wood: 30, stone: 30, iron: 38 }, lvl: 2 },
  { b: 'c_l2', at: 'workshop', cost: { wood: 30, stone: 30, iron: 46 }, lvl: 3 }, { b: 'c_l3', at: 'workshop', cost: { wood: 30, stone: 30, iron: 54 }, lvl: 4 }, { b: 'c_l4', at: 'workshop', cost: { wood: 30, stone: 30, iron: 62 }, lvl: 5 }, { b: 'c_j1', at: 'workshop', cost: { wood: 30, stone: 30, iron: 38 }, lvl: 2 },
  { b: 'c_j2', at: 'workshop', cost: { wood: 30, stone: 30, iron: 46 }, lvl: 3 }, { b: 'c_j3', at: 'workshop', cost: { wood: 30, stone: 30, iron: 54 }, lvl: 4 }, { b: 'c_j4', at: 'workshop', cost: { wood: 30, stone: 30, iron: 62 }, lvl: 5 }, { b: 'c_r1', at: 'workshop', cost: { wood: 30, stone: 30, iron: 38 }, lvl: 2 },
  { b: 'c_r2', at: 'workshop', cost: { wood: 30, stone: 30, iron: 46 }, lvl: 3 }, { b: 'c_r3', at: 'workshop', cost: { wood: 30, stone: 30, iron: 54 }, lvl: 4 }, { b: 'c_r4', at: 'workshop', cost: { wood: 30, stone: 30, iron: 62 }, lvl: 5 }, { b: 'c_b1', at: 'workshop', cost: { wood: 30, stone: 30, iron: 38 }, lvl: 2 },
  { b: 'c_b2', at: 'workshop', cost: { wood: 30, stone: 30, iron: 46 }, lvl: 3 }, { b: 'c_b3', at: 'workshop', cost: { wood: 30, stone: 30, iron: 54 }, lvl: 4 }, { b: 'c_b4', at: 'workshop', cost: { wood: 30, stone: 30, iron: 62 }, lvl: 5 },
  { b: 'trinket', at: 'foundry', cost: { wood: 10, stone: 12, iron: 18 } },
];
export const BUILDS = {
  house: { name: 'Cottage', d: 'Home for 2 villagers you can hire. Each new cottage costs more.', max: 4 }, workshop: { name: 'Core Forge', d: 'Craft Cores: powerful items only your class can use.', cost: { wood: 45, stone: 20 }, max: 1 }, foundry: { name: 'Brass Foundry', d: 'Craft trinkets.', cost: { wood: 35, stone: 40, iron: 10 }, max: 1 }, coreworks: { name: 'Tuning Bench', d: 'Craft Tuning Kits that raise an item to your current level.', cost: { wood: 90, stone: 80, iron: 40 }, max: 1 }, tradepost: { name: 'Trading Post', d: 'A travelling merchant visits between waves with random trades.', cost: { wood: 150, stone: 120, iron: 40 }, max: 1, minLvl: 10 },
};
export const HOUSE_COSTS = [{ wood: 100, stone: 50, iron: 50 }, { wood: 800, stone: 400, iron: 400 }, { wood: 1000, stone: 500, iron: 500 }, { wood: 1000, stone: 500, iron: 500 }];
export const SKILLS = {
  gun: ['Hot Barrels', '+12% ranged damage', 10], rate: ['Quick Trigger', '+10% fire rate', 8], sregen: ['Pressure Valves', '+15% steam refill speed', 5], gcrit: ['Dead Eye', '+3% critical chance with basic attacks', 5], tesla: ['Tesla Grenade', 'Lightning grenade that chains between monsters. Scales with ranged damage.', 5, 1], barrage: ['Mortar Barrage', 'Shells rain down on the spot you aim at. Scales with ranged damage.', 5, 1],
  melee: ['Heavy Arm', '+15% melee damage', 10], mrate: ['Quick Hands', '+10% melee attack speed', 5], cleave: ['Wide Arcs', '+12% melee reach and arc', 4], burst: ['Steam Burst', 'Blast everything around you away. Scales with melee damage.', 5, 1], whirl: ['Sawstorm', 'Spin for 3 seconds, cutting everything near you while you move.', 5, 1],
  hp: ['Iron Constitution', '+20 max life', 10], speed: ['Fleet Boots', '+6% move speed', 5], tank: ['Bigger Boiler', '+25% steam pressure', 6], armor: ['Plated Hide', '+4 armor', 5], overdrive: ['Overdrive', '+100% move speed for 5 seconds.', 5, 1], dash: ['Steam Dash', 'Dash the way you move, straight through monsters, taking no damage.', 5, 1], turret: ['Clockwork Turret', 'Set up a gun turret that fires for 12 seconds. Scales with ranged damage.', 5, 1],
  hpregen: ['Steam Lungs', '+0.5 life per second, and it starts 1s sooner', 5], wavehp: ['Field Dressing', 'Heal 20% of max life after each wave', 5], leech: ['Leech Valve', 'Heal 2 life per kill', 5], hithp: ['Siphon Gears', 'Heal 1 life per hit with basic attacks', 5], swind: ['Second Wind', 'Once per wave, when you drop under 30% life, heal 15% of your life per level', 3], mend: ['Steam Mend', 'Heal a large part of your max life.', 5, 1],
  mhp: ['Drill Sergeant', '+25% mercenary life', 5], mdmg: ['Marksmen', '+20% fighter damage', 5], mrally: ['Rally Horn', 'Knocked-out mercenaries get up after 30s (5s sooner per level)', 3], mgath: ['Foreman', '+30% gatherer yield', 5], mrevive: ['Field Surgeon', 'Stand next to a knocked-out mercenary for 5s to revive them', 1],
  gwood: ['Lumberjack', '+50% wood', 4], gstone: ['Stonecrusher', '+50% stone', 4], giron: ['Scrapper', '+50% iron', 4], thunter: ['Treasure Hunter', 'Shows strongboxes on the minimap', 1], magf: ['Magpie', '+10% chance of rarer loot', 5],
};
export const TREE = [
  ['Gunslinger', '#ffb35c', ['gun', 'rate', 'gcrit', 'sregen', 'tesla', 'barrage']], ['Brawler', '#ff7a5a', ['melee', 'mrate', 'cleave', 'burst', 'whirl']], ['Engineer', '#7ec8ff', ['hp', 'armor', 'speed', 'tank', 'dash', 'overdrive', 'turret']], ['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind', 'mend']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']],
];
// ---- Boilerheart. Heat replaces steam: more Heat means less damage taken, and his spells burn it. ----
Object.assign(SKILLS, {
  vent: ['Vent', 'Blast out all your Heat at once. More Heat does more damage and hits wider: a 90 degree cone at 10% Heat, a full circle at 100%.', 5, 2], schain: ['Steamchain', 'Hooks one monster, then up to 4 more. All of them are taunted for 10 seconds.', 5, 2], swallow: ['Swallow Fire', 'A fire aura that eats every bullet and spell shot and turns them into Heat.', 5, 2], belch: ['Lava Belch', 'You burp a wide puddle of lava where you aim. Monsters in it burn and walk half as fast. More Heat makes a bigger puddle.', 5, 2],
  geyser: ['Steam Geyser', 'You stomp, and hot steam shoots out under the 6 closest monsters, one after the other. It throws them in the air and stuns them. Bosses are not stunned.', 5, 2],
  potato: ['Hot Potato', 'You throw a glowing coal that jumps from monster to monster 8 times. It does 15% more damage with each jump and explodes on the last one. A monster that is alone only takes a third. Each jump gives you 2 Heat.', 5, 2], forge: ['Forgeskin', 'Molten metal armor. When it ends it explodes into lava shards, stronger for every hit you took.', 5, 2], melt: ['Meltdown', 'For 5 seconds you cannot die and burn everything around you. Costs 5% of max life per second, each kill gives some back.', 5, 2],
  bgain: ['Hungry Furnace', '+15% Heat from hits', 5], bred: ['Thick Iron', '+3% damage reduction at full Heat', 5], bfire: ['White Fire', '+12% spell damage', 10], bcd: ['Quick Stoker', '-5% spell cooldowns', 4],
});
// ---- Bellringer. No resource, only cooldowns. Bell marks go on with the bell and spells spend them (Shackle keeps them). ----
Object.assign(SKILLS, {
  brope: ['Bell Rope', 'You swing on a rope to where you aim, up to 8m. You kick every monster on the way and mark it. Nothing can hit you while you swing. Gives you a shield.', 5, 2], bdrop: ['Bell Drop', 'A giant bell falls where you aim and stuns everyone it hits for 1s. It uses up the mark of one monster and traps it inside. That monster takes the damage again when the bell lifts. Bosses cannot be trapped, but take 50% more damage if they are marked. Gives you a shield.', 5, 2],
  shackle: ['Shackle', 'Links and stuns marked monsters. For 5s they share 30% of the damage they take. Keeps the marks. Gives you a shield.', 5, 2], toll: ['Toll', 'Shockwave around you. Triple damage to marked monsters. Uses up the marks. Gives you a shield.', 5, 2], hour: ['Wrong Hour', 'Huge clock where you aim: 80% slower movement, 50% slower attacks. Uses up marks to freeze for 1s. Gives you a shield.', 5, 2], hush: ['Hush', 'Uses up every mark. Those monsters cannot attack or cast. Gives you a shield.', 5, 2], rewind: ['Rewind', 'The monster you aim at fights for you, then dies. Uses up its mark to hit 50% harder. Not on bosses. Gives you a shield.', 5, 2], slowd: ['Slowdown', 'Marks every monster on the map and slows them 50%. You, your mercenaries and your summons move 50% faster, and you get +100% Damage to summons. Gives you a big shield.', 5, 2],
  rspell: ['Resonance', '+12% spell damage', 10], rmark: ['Long Echo', '+0.6s bell mark duration', 5], rslow: ['Heavy Bell', 'Marks slow 5% more', 4], rcd: ['Clockwork Mind', '-5% cooldowns', 4],
});
// ---- Powderjack. His legs are shotguns: 4 shots, a reload, and flying makes the next shot stronger. ----
Object.assign(SKILLS, {
  legs: ['Leg Shot', 'Kick and fire one leg in a cone. 4 shots, then a reload.', 1, 2], kickb: ['Kickback', 'Fire both legs: huge damage up close, and you fly far backward. Uses no shots.', 5, 2], ptrail: ['Powder Trail', 'Leave a wide trail of gunpowder for 4s. Your next shot lights it. The fire does not hurt you.', 5, 2], skysh: ['Skyshot', 'Fly over everything and land where you aim, firing all around. You cannot be hit in the air.', 5, 2], lastb: ['Last Barrel', '10s of 50% faster shots, 50% more range and 50% more damage. No knockback and no reload.', 5, 2],
  pspell: ['Black Powder', '+12% damage', 10], pfly: ['Long Flight', 'Each meter flown gives 2% more damage to the next shot', 5], pmag: ['Longer Tubes', '+1 shot before a reload', 2], prel: ['Fast Hands', '+15% reload speed', 4], pcd: ['Short Fuse', '-5% spell cooldowns', 4],
});
export const JSPELLS = [['kickb', 'KeyQ', 'Q'], ['ptrail', 'KeyR', 'R'], ['skysh', 'KeyF', 'F'], ['lastb', 'KeyV', 'V']];
export const JPOW = { revolver: 'Every 5th leg shot explodes.', harpoon: 'Leg shots slow monsters by 50% for 1 second.', tesla: 'Leg shots send lightning to 4 more monsters.', flamer: 'Leg shots set monsters on fire.', gatling: 'Two more shots before a reload.', cog: '+20% damage while you have a flight bonus or Last Barrel.', valve: 'Kills load one shot.', goggles: 'Critical hits of your basic attack cut all cooldowns by 0.1 seconds.' };
export const JAFF = { regen: '+{}% reload speed' };
// ---- Lamplighter. Oil gives critical chance and Shadow damage: it burns while his flame is lit and comes back in the dark. ----
Object.assign(SKILLS, {
  thrust: ['Thrust', 'A long, narrow stab that goes through monsters. Triple damage from the dark (double on bosses).', 1, 2], snuff: ['Snuff', 'A circle of darkness. Monsters cannot see you inside it until you hit one.', 5, 2], wick: ['Wick', 'Dash in a straight line and stab every monster on the way.', 5, 2], flashp: ['Flashpoint', 'Vanish and reappear behind the monster you aim at. You stay invisible until you hit something.', 5, 2], blkout: ['Blackout', 'The whole map goes dark. Your blade grows and reaches 50% farther.', 5, 2],
  lspell: ['Sharp Edge', '+12% damage', 10], loil: ['Slow Burn', 'Oil lasts 15% longer', 4], lcrit: ['Pure Oil', '+5% critical chance at full oil', 4], lhide: ['Long Shadow', 'A kill in the dark hides you 0.3s longer', 4], lcd: ['Short Wick', '-5% spell cooldowns', 4],
});
export const LSPELLS = [['snuff', 'KeyQ', 'Q'], ['wick', 'KeyR', 'R'], ['flashp', 'KeyF', 'F'], ['blkout', 'KeyV', 'V']];
export const LPOW = { fist: 'Thrusts stun for 1 second.', axe: 'Each thrust throws a cutting wave.', hammer: 'Thrusts from the dark explode.', cog: '+20% damage while you are in the dark.', valve: 'Kills give 12 oil.', goggles: 'Critical hits of your basic attack give 6 oil.' };
export const LAFF = { regen: '+{}% oil duration' };
// ---- Scrapfather. Big Tom fights for him: one machine with three fluids and three weapons. ----
Object.assign(SKILLS, {
  wthrow: ['Wrench Throw', 'Throw your wrench. Big Tom attacks the monster it hits.', 1, 2], wake: ['Wake Up', 'Wakes Big Tom. He fights for you until he breaks. If he is awake, this spell is Jump Up: he jumps where you aim and slams the ground.', 5, 2], fluid: ['Switch Fluid', 'Big Tom changes his fluid: empty, Cold, then Poison. The new one sprays out all around him. Empty, he does Physical damage, 20% more of it.', 5, 2], parts: ['Spare Parts', 'Big Tom changes his weapon: the hammer stuns, the bardiche cuts everyone in front, the cannon shoots. His next hit does double damage.', 5, 2], aboard: ['All Aboard', 'Climb inside Big Tom and drive him. You are the summon now: everything that helps summons helps you. You cannot die inside. Press it again to climb out.', 5, 2],
  magnet: ['Magnet', 'Big Tom raises a giant magnet and pulls every monster to him. Then he slams the ground. Bosses are not pulled, but they take the hit.', 5, 2],
  swap: ['Swap', 'You and Big Tom trade places. Hot steam bursts at both spots, and nothing can hurt you for half a second. With Twin Toms, you trade with the one you aim at.', 5, 2],
  roller: ['Steam Roller', 'Big Tom becomes an iron ball and rolls where you aim, over everything. He takes half the damage while he rolls. You still walk, throw and cast.', 5, 2],
  umbr: ['Umbrella', 'Big Tom stands over you with a giant iron umbrella. Bullets fly back at the monster that shot them, and every other attack hurts you 70% less.', 5, 2] });
export const SSPELLS = [['wake', 'KeyQ', 'Q'], ['fluid', 'KeyR', 'R'], ['parts', 'KeyF', 'F'], ['magnet', 'KeyH', 'H'], ['swap', 'KeyC', 'C'], ['roller', 'KeyX', 'X'], ['umbr', 'KeyG', 'G'], ['aboard', 'KeyV', 'V']];
export const SPOW = { cog: '+20% damage while you are inside Big Tom.', valve: 'Kills repair 3% of Big Tom\u2019s life.', goggles: 'Critical hits of your basic attack cut all cooldowns by 0.3 seconds.' };
export const SAFF = { regen: '+{}% life for Big Tom' };
// ---- Hivekeeper. His body is a hive: the wasps come by themselves, fight for him, and some spells use them up. ----
Object.assign(SKILLS, {
  stingr: ['Stinger', 'Shoot a stinger. Your wasps attack the monster it hits.', 1, 2], swarm: ['Swarm', 'All your wasps dive on the place you aim at. Each one that hits also poisons.', 5, 2], wshell: ['Wax Shell', 'Up to 5 wasps turn into wax and shield you.', 5, 2], hnest: ['Nest', 'A strong poison curse on one monster. When it dies, the curse jumps to 3 monsters close to it.', 5, 2], hqueen: ['The Queen', 'A giant wasp fights for you. She lays a new wasp every second, and you can have 10 more of them.', 5, 2] });
export const HSPELLS = [['swarm', 'KeyQ', 'Q'], ['wshell', 'KeyR', 'R'], ['hnest', 'KeyF', 'F'], ['hqueen', 'KeyV', 'V']];
export const HPOW = { cog: '+20% damage while you have 15 wasps or more.', valve: 'Kills have a 25% chance to hatch a wasp.', goggles: 'Critical hits of your basic attack hatch a wasp.' };
export const HAFF = { regen: '+{}% wasp hatching speed' };
// ---- The Illusionist. fear: seconds, boss: how much of it a boss gets, up: more Shadow damage to scared monsters, nvt: seconds unseen after a hit (Never There), nvtC: seconds until it works again. eat: life back for a bite ----
export const NIGHTK = ['nboo', 'nbad', 'nstay']; // the three spells of the Nightmare: they take the place of your other keys
// atk: seconds for one whisper, cone: half of the arc of Face in the Dark, blow: how hard Blown Away pushes, pan0: how long a monster runs at least before it explodes, panD: how far away the one it runs into should be, sil: how long he cannot cast after The Real Me
export const ILL = { atk: .72, cone: .7, blow: 60, pan0: .4, panD: 2, sil: 3, size: 1.8, duel: 10, duelUp: .5, fear: 4, boss: .25, up: .3, nvt: 2, nvtC: 6, eat: .06, bite: 2.2, red: .5 };
Object.assign(SKILLS, {
  whisp: ['Whisper', 'A small shadow flies out of your empty bowl and into a monster.', 1, 2], boo: ['Boo', 'Your shadow grows behind you and screams. Everything around you is scared.', 5, 2], paper: ['Paper Man', 'You were never there. The monsters attack a paper copy while you appear where you aim. Then the copy bursts.', 5, 2], panic: ['Panic', 'Every scared monster close to you runs into another one and explodes. More than one explosion on the same monster does 35% damage. If nobody is scared, it first scares the closest ones. Bosses cannot run, they explode where they stand.', 5, 2], sheep: ['Sheep Trick', 'A monster becomes a small wind-up sheep. Walk into it to kick it: it flies at the closest monster and explodes.', 5, 2], wface: ['Wrong Face', 'A monster suddenly looks like you, and all the others attack it.', 5, 2], dream: ['Bad Dream', 'A monster falls asleep, and its nightmare comes out to fight for you.', 5, 2], room: ['Closing Room', 'Four walls of shadow hands close in and crush everything between them.', 5, 2], realme: ['The Real Me', 'The weak old man was the illusion. You become the Nightmare: wide claws, half the damage taken, and everything close to you is scared. It eats small monsters whole, and that heals you. Your other three keys become the spells of the Nightmare. When you turn back, you are Silenced for 3 seconds: you cannot cast spells.', 5, 2],
  nboo: ['BOO!', 'A Nightmare even bigger than you rises behind you and screams. Everything around you is Petrified: it has all the effects of Fear, and it cannot move at all.', 1, 2], nbad: ['Bad Nightmares', 'A pack of small nightmares comes out of the dark and attacks everyone.', 1, 2], nstay: ['Stay With Me', 'You take one monster with you into another world, alone. Time stops outside. You do 50% more damage to it there. You both come back when it dies or when the time is up.', 1, 2] });
export const ISPELLS = [['boo', 'KeyQ', 'Q'], ['paper', 'KeyR', 'R'], ['panic', 'KeyF', 'F'], ['sheep', 'KeyH', 'H'], ['wface', 'KeyC', 'C'], ['dream', 'KeyX', 'X'], ['room', 'KeyG', 'G'], ['realme', 'KeyV', 'V']];
export const IPOW = { cog: '+20% damage to scared monsters.', valve: 'Kills have a 25% chance to scare the closest monster.', goggles: 'Critical hits of your basic attack cut all cooldowns by 0.3 seconds.' };
export const IAFF = { regen: '+{}% Fear time' };
export const CLASSES = { test: { n: 'TestClass', d: 'The original hero. His Core is his gun. Runs on steam.' }, boiler: { n: 'Boilerheart', d: 'Close-range fire mage and tank. Getting hit fills him with Heat. Heat protects him and fuels his spells. Each kill heals him.' }, bell: { n: 'Bellringer', d: 'Melee controller. Every hit leaves a bell mark that slows. Spend the marks on his spells. Marked monsters that die cut a cooldown.' }, jack: { n: 'Powderjack', d: 'Long-range gunner with shotguns for legs. High damage, low life. Flying makes his next shot stronger. Double damage to a lone target.' }, lamp: { n: 'Lamplighter', d: 'Assassin with a lantern for a head. Hides in the dark, then kills with one huge hit. Oil gives critical chance and Shadow damage.' }, scrap: { n: 'Scrapfather', d: 'A small old man with one giant machine. Big Tom changes his weapon and his fluid, and you can climb inside him. Element effects happen three times as often.' }, hive: { n: 'Hivekeeper', d: 'His body is a beehive. A swarm of poison wasps fights for him, and every poisoned monster that dies gives him one more.' }, illus: { n: 'Illusionist', d: 'A weak old beggar from another world. His Shadow spells scare monsters until they no longer see him. Then he shows them his real face.' } };
export const RSPELLS = [['shackle', 'KeyQ', 'Q'], ['toll', 'KeyR', 'R'], ['hour', 'KeyF', 'F'], ['brope', 'KeyH', 'H'], ['hush', 'KeyC', 'C'], ['rewind', 'KeyX', 'X'], ['bdrop', 'KeyG', 'G'], ['slowd', 'KeyV', 'V']];
export const RPOW = { cog: '+20% damage to marked monsters.', valve: 'Kills cut all cooldowns by 1 second.', goggles: 'Critical hits of your basic attack cut all cooldowns by 0.3 seconds.' };
export const RAFF = { regen: '+{}% bell mark duration' };
export const BSPELLS = [['vent', 'KeyQ', 'Q'], ['schain', 'KeyR', 'R'], ['swallow', 'KeyF', 'F'], ['belch', 'KeyH', 'H'], ['geyser', 'KeyC', 'C'], ['forge', 'KeyX', 'X'], ['potato', 'KeyG', 'G'], ['melt', 'KeyV', 'V']];
export const BPOW = { cog: '+20% damage while above half Heat.', valve: 'Kills give 12 Heat.', goggles: 'Critical hits of your basic attack give 6 Heat.' };
export const BAFF = { regen: '+{}% Heat gained' };
export const ACTIVES = Object.keys(SKILLS).filter(k => SKILLS[k][3] === 1);
// skill window: spells in a row on top (they unlock with your level), then five branches of passives, the class one in the middle
export const PASSIVES = {
  test: [['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind']], ['Gunslinger', '#ffb35c', ['gun', 'rate', 'gcrit', 'sregen', 'tank']], ['Brawler', '#ff7a5a', ['melee', 'mrate', 'hp', 'armor', 'cleave', 'speed']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']]],
  boiler: [['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind']], ['Fighter', '#ff7a5a', ['mrate', 'cleave', 'hp', 'armor', 'speed']], ['Stoker', '#ffb04c', ['bfire', 'melee', 'bgain', 'bred', 'bcd', 'gcrit']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']]],
  bell: [['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind']], ['Fighter', '#ff7a5a', ['mrate', 'cleave', 'hp', 'armor', 'speed']], ['Keeper', '#6fe3dc', ['rspell', 'melee', 'rmark', 'rslow', 'rcd', 'gcrit']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']]],
  jack: [['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind']], ['Survivor', '#7ec8ff', ['hp', 'armor', 'speed', 'pcd', 'gcrit']], ['Gunner', '#ffb35c', ['pspell', 'rate', 'pfly', 'pmag', 'prel']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']]],
  scrap: [], hive: [], illus: [],
  lamp: [['Medic', '#6fe0a0', ['hpregen', 'wavehp', 'leech', 'hithp', 'swind']], ['Survivor', '#7ec8ff', ['hp', 'armor', 'speed', 'mrate', 'gcrit']], ['Assassin', '#ffcf6a', ['lspell', 'lcrit', 'loil', 'lhide', 'lcd']], ['Commander', '#d9a0ff', ['mhp', 'mdmg', 'mrally', 'mgath', 'mrevive']], ['Prospector', '#c9cf6a', ['gwood', 'gstone', 'giron', 'magf', 'thunter']]],
};
export const BASIC = { test: null, boiler: null, bell: null, jack: 'legs', lamp: 'thrust', scrap: 'wthrow', hive: 'stingr', illus: 'whisp' };
export const PICON = { gun: 'revolver', rate: 'gatling', sregen: 'valve', gcrit: 'goggles', tank: 'weave', melee: 't_blade', mrate: 'gloves', cleave: 's_axe', hp: 'heart', armor: 'cuirass', speed: 'boots', hpregen: 't_moss', wavehp: 's_band', leech: 't_skull', hithp: 'duster', swind: 'helm', mhp: 't_shield', mdmg: 'rifle', mrally: 'hat', mgath: 'gauntlet', mrevive: 's_key', gwood: 'wood', gstone: 'stone', giron: 'iron', magf: 't_dice', thunter: 's_box', bfire: 's_flame', bgain: 'coal', bred: 'greaves', bcd: 's_gauge', rspell: 's_bell', rmark: 't_sand', rslow: 't_anchor', rcd: 's_spring', pspell: 't_shells', pfly: 's_feather', pmag: 'blunder', prel: 'cog', pcd: 's_fuse', lspell: 't_blade', lcrit: 'lucky', loil: 's_oil', lhide: 's_moon', lcd: 's_candle' };
// the four spell keys and the level that opens each one
export const KEYS4 = ['Q', 'R', 'F', 'V'], SLOT_LVL = [1, 5, 10, 15];
// the level that opens each spell, by its letter in the class lists
export const KEY_LVL = { Q: 1, R: 5, F: 10, H: 11, C: 12, X: 13, G: 14, V: 15 }, CSPELLS = { boiler: BSPELLS, bell: RSPELLS, jack: JSPELLS, lamp: LSPELLS, scrap: SSPELLS, hive: HSPELLS, illus: ISPELLS, test: [] };
export const DUMMY = { n: 'Training Dummy', hp: 1, dmg: 0, spd: 0, r: .5, range: 0, pow: 1, kind: 'mech', ai: 'dummy', mass: 1e6, h: 1.9, step: 1 };
// speeds in m/s. pow = threat cost used to build a wave
export const EN = {
  hound: { n: 'Cogfang Hound', hp: 30, dmg: 8, spd: 6.0, r: .42, range: 1.15, from: 1, pow: 1, kind: 'mech', ai: 'lunge', atk: .55, mass: 1, h: 1, step: 1.5 },
  spider: { n: 'Scuttler', hp: 17, dmg: 6, spd: 5.2, r: .36, range: 1, from: 2, pow: .55, kind: 'mech', ai: 'lunge', atk: .5, mass: .7, h: .7, step: 1.3 },
  raider: { n: 'Scrap Raider', hp: 48, dmg: 12, spd: 4.3, r: .38, range: 1.5, from: 2, pow: 1.3, kind: 'flesh', ai: 'melee', atk: .7, mass: 1.2, h: 1.8, step: 2.3 },
  stitched: { n: 'Stitched', hp: 85, dmg: 16, spd: 2.7, r: .4, range: 1.45, from: 3, pow: 1.6, kind: 'gore', ai: 'melee', atk: .9, mass: 1.6, h: 1.8, step: 1.7 },
  kettle: { n: 'Kettle Bomber', hp: 26, dmg: 34, spd: 5.0, r: .4, range: 1.7, from: 4, pow: 1.3, kind: 'mech', ai: 'bomb', atk: .75, mass: 1, h: 1.1, step: 1.1 },
  rifle: { n: 'Black Guild Rifleman', hp: 40, dmg: 13, spd: 3.5, r: .38, range: 11, from: 4, pow: 1.6, kind: 'flesh', ai: 'shoot', atk: .9, mass: 1.1, h: 1.8, step: 2.3, cd: 2.1 },
  boar: { n: 'Boiler Boar', hp: 120, dmg: 22, spd: 3.5, r: .62, range: 1.6, from: 5, pow: 2.5, kind: 'mech', ai: 'charge', atk: .7, mass: 3.4, h: 1.2, step: 1.3 },
  sentinel: { n: 'Brass Sentinel', hp: 190, dmg: 28, spd: 2.5, r: .55, range: 1.9, from: 6, pow: 3.2, kind: 'mech', ai: 'melee', atk: 1.05, mass: 4, h: 2, front: .5, step: 1.5 },
  tesla: { n: 'Voltaic Acolyte', hp: 62, dmg: 16, spd: 3.1, r: .38, range: 9.5, from: 7, pow: 2.4, kind: 'flesh', ai: 'cast', atk: 1, mass: 1.2, h: 1.9, step: 1.5, cd: 3.1 },
  gunner: { n: 'Tripod Gunner', hp: 125, dmg: 7, spd: 2.6, r: .5, range: 9.5, from: 8, pow: 2.8, kind: 'mech', ai: 'burst', atk: 1.6, mass: 2.4, h: 1.3, step: 1, cd: 2.6 },
  brute: { n: 'Piston Brute', hp: 380, dmg: 38, spd: 2.5, r: .75, range: 2.3, from: 9, pow: 5, kind: 'gore', ai: 'slam', atk: 1.5, mass: 6, h: 2.3, step: 1.7 },
  butcher: { n: 'The Foundry Butcher', hp: 860, dmg: 25, spd: 3.0, r: .95, range: 2.9, boss: 1, kind: 'gore', ai: 'boss', atk: 1.05, mass: 20, h: 3.1, step: 2.4 },
  queen: { n: 'Mother of Cogs', hp: 820, dmg: 26, spd: 4.0, r: 1.15, range: 2.8, boss: 1, kind: 'mech', ai: 'boss', atk: .85, mass: 20, h: 2, step: 3 },
  colossus: { n: 'The Colossus', hp: 1150, dmg: 40, spd: 2.2, r: 1.2, range: 3.3, boss: 1, kind: 'mech', ai: 'boss', atk: 1.3, mass: 40, h: 4, step: 2.7 },
};
// ---- the Delirium dimension: waves after 100. `as` is the monster it moves and attacks like, `from` the Delirium wave it first shows up in
Object.assign(EN, {
  dhound: { n: 'Nightmare Hound', hp: 46, dmg: 11, spd: 6.6, r: .44, range: 1.2, from: 1, pow: 1.5, kind: 'gore', ai: 'lunge', atk: .5, mass: 1.2, h: 1.1, step: 1.5, as: 'hound', dbl: 1 },
  dcrawl: { n: 'Brood Eye', hp: 28, dmg: 9, spd: 5.6, r: .38, range: 1, from: 1, pow: 1.15, kind: 'gore', ai: 'lunge', atk: .5, mass: .8, h: .8, step: 1.3, as: 'spider' },
  dfiend: { n: 'Horned Fiend', hp: 74, dmg: 16, spd: 4.8, r: .4, range: 1.6, from: 1, pow: 1.8, kind: 'gore', ai: 'melee', atk: .65, mass: 1.5, h: 1.9, step: 2.3, as: 'raider' },
  dscream: { n: 'Screaming Skull', hp: 34, dmg: 38, spd: 5.4, r: .4, range: 1.7, from: 1, pow: 1.5, kind: 'gore', ai: 'bomb', atk: .7, mass: 1, h: 1.3, step: 1.6, as: 'kettle' },
  dhex: { n: 'Void Hexer', hp: 56, dmg: 14, spd: 3.6, r: .4, range: 11, from: 1, pow: 2, kind: 'gore', ai: 'shoot', atk: .9, mass: 1.2, h: 1.9, step: 1.8, cd: 2.1, as: 'rifle' },
  dhusk: { n: 'Weeping Husk', hp: 105, dmg: 19, spd: 3.2, r: .42, range: 1.7, from: 2, pow: 2.2, kind: 'gore', ai: 'melee', atk: .85, mass: 1.6, h: 2.1, step: 1.9, as: 'stitched', blink: 1 },
  dram: { n: 'Abyss Ram', hp: 150, dmg: 25, spd: 3.8, r: .66, range: 1.7, from: 2, pow: 3, kind: 'gore', ai: 'charge', atk: .7, mass: 3.8, h: 1.3, step: 1.3, as: 'boar' },
  dknight: { n: 'Dread Reaper', hp: 220, dmg: 31, spd: 2.9, r: .55, range: 2.1, from: 3, pow: 3.7, kind: 'gore', ai: 'melee', atk: .95, mass: 4, h: 2.2, step: 1.6, as: 'sentinel' },
  doracle: { n: 'Dream Eater', hp: 78, dmg: 15, spd: 3.2, r: .4, range: 9.5, from: 3, pow: 2.8, kind: 'gore', ai: 'cast', atk: 1, mass: 1.2, h: 2, step: 1.8, cd: 3, as: 'tesla' },
  dgaze: { n: 'The Watcher', hp: 145, dmg: 9, spd: 2.9, r: .5, range: 9.5, from: 4, pow: 3.3, kind: 'gore', ai: 'burst', atk: 1.5, mass: 2.4, h: 1.7, step: 2, cd: 2.4, as: 'gunner' },
  dbrute: { n: 'Pit Horror', hp: 390, dmg: 42, spd: 2.8, r: .78, range: 2.4, from: 5, pow: 5.6, kind: 'gore', ai: 'slam', atk: 1.4, mass: 6, h: 2.5, step: 1.8, as: 'brute' },
  // sz = his size at full life and just before he dies
  hank: { n: 'Hank, the Strongman', say: 'The more you hurt him, the smaller he gets.', hp: 1200, dmg: 72, spd: 2.7, r: .62, range: 3, boss: 1, hk: 1, sz: [1.95, .62], kind: 'gore', ai: 'boss', atk: 1, mass: 30, h: 2.45, step: 2.4, as: 'hank' },
  ahank: { n: 'Angry Hank', say: 'He came back. Now he gets bigger.', hp: 1240, dmg: 39, spd: 3, r: .62, range: 3, boss: 1, hk: 1, sz: [1.2, 2.3], kind: 'gore', ai: 'boss', atk: 1, mass: 40, h: 2.45, step: 2.6, as: 'hank' },
  fdrake: { n: 'The Furnace', say: 'Hurt him when his furnace door is open.', hp: 520, dmg: 46, spd: 3.1, r: 1.35, range: 4.4, boss: 1, drk: 1, alone: 1, kind: 'gore', ai: 'boss', atk: 1, mass: 90, h: 2.4, step: 3.6, as: 'drake' },
  dlord: { n: 'The Nightmare King', hp: 980, dmg: 28, spd: 3.3, r: 1, range: 3, boss: 1, kind: 'gore', ai: 'boss', atk: 1, mass: 20, h: 3.3, step: 2.4, as: 'butcher' },
  dmother: { n: 'Mother of Nightmares', hp: 940, dmg: 29, spd: 4.2, r: 1.2, range: 2.9, boss: 1, kind: 'gore', ai: 'boss', atk: .85, mass: 20, h: 2.2, step: 3, as: 'queen', brood: 'dcrawl' },
  dgod: { n: 'The Hollow God', hp: 1280, dmg: 44, spd: 2.5, r: 1.2, range: 3.4, boss: 1, kind: 'gore', ai: 'boss', atk: 1.25, mass: 40, h: 4.2, step: 2.7, as: 'colossus' },
});
for (const k in EN) { if (!EN[k].as) EN[k].as = k; else EN[k].dem = 1; } EN.hank.dem = 0;
export const LVL_MAX = 100, wname = w => w > LVL_MAX ? `Delirium ${w - LVL_MAX}` : `Wave ${w}`, DREAM_AT = 500; // the last Delirium wave. After it the gate to Dreams opens
// a Delirium Crystal makes one stat of an item 20% better, up to 5 times on the same stat
export const CRYS = { up: .2, max: 5, re: 3 }; // re: how many times a Mythic Crystal can reroll the same place on an item
// ---- Artifacts: one of a kind items with a rainbow name. The stats are always the same, only their strength is rolled.
// base = lowest and highest main stat, p = the same for the passive, neg = stats that count against you
export const ART = {
  a_satan: { cls: 'jack', base: [250, 350], p: [100, 200], af: ['bdmg', 'dmg', 'crit', 'loh', 'move', 'aspd'], neg: ['aspd'], t: v => `Leg Shot does Fire damage and fires a fireball instead of bullets. It explodes on the first monster and deals {{${v}|ball}} to everything around it.` },
  // Ding Dong: hits stack bells, the third one goes off by itself. r = how far the blast reaches, side = its share for the monsters around
  a_ding: { cls: 'bell', ic: 'art_ding', base: [200, 300], p: [500, 500], r: 2.6, side: .2, af: ['aspd', 'aoe', 'loh', 'regen', 'barc', 'brng'], neg: [], bad: 'You can no longer gain shields', t: v => `Bells stack up to 3 on a monster. The third one makes it explode for {{${v}|ding}}. Monsters close to it take a fifth of that.` },
};
// Runes: Artifact trinkets, one for each damage type. fx: their own stats with [lowest, highest], then 3 random ones. You can wear one Rune in total
const RUNE = (rune, i, fx) => ({ cls: '', rune, i, fx, af: Object.keys(fx), more: 3, neg: [], bad: 'You can only wear one Rune of Element' });
Object.assign(ART, {
  r_flame: RUNE('fire', 0, { c_burn: [30, 70], x_burn: [200, 300], d_fire: [200, 300], t_burn: [100, 100] }), r_blood: RUNE('phys', 1, { c_bleed: [30, 70], x_bleed: [200, 300], d_phys: [200, 300], t_bleed: [100, 100] }),
  r_frost: RUNE('cold', 2, { c_slow: [30, 70], c_freeze: [10, 20], d_cold: [200, 300], t_slow: [100, 100], t_freeze: [100, 100] }), r_storm: RUNE('light', 3, { c_silence: [30, 70], c_stun: [10, 20], d_light: [200, 300], t_silence: [100, 100], t_stun: [100, 100] }),
  r_venom: RUNE('pois', 4, { c_tox: [30, 70], x_tox: [200, 300], d_pois: [200, 300], t_tox: [100, 100] }), r_shadow: RUNE('shad', 5, { c_dark: [30, 70], w_dark: [10, 20], d_shad: [200, 300] }),
});
// Cores for every class. ty: their random stats come from this type
Object.assign(ART, {
  a_dragon: { cls: '', ic: 'art_dragon', ty: 'fire', no: ['s_burn'], base: [250, 300], p: [100, 100], fx: { aoe: [100, 150], c_burn: [100, 100] }, af: ['aoe', 'c_burn'], more: 3, neg: [], bad: 'You can only cast Fire skills', t: () => 'Your basic attack does Fire damage. Burning never has more than 1 stack.' },
  a_disc: { cls: '', ic: 'art_disc', ty: 'shad', evade: .15, life: .8, base: [200, 300], p: [100, 100], fx: { move: [50, 80] }, af: ['move'], more: 3, neg: [], bad: '-20% life', t: () => 'All your spells and your basic attack do Shadow damage. You have a 15% chance to evade any damage.' },
});
// Heart of the Furnace: Heat goes over 100%. up = damage, down = damage reduced, for every 1% of Heat above 100%. max = the most Heat, in %
export const FURN = { max: 200, up: 5, down: .5 };
// The Last Flame: thrusts put death stacks on a monster, a spell takes them. boss = the share of its life a boss loses instead
export const DEATH = { n: 3, boss: .05 };
// Doppelganger: wait = seconds until he comes back. Damage to summons counts twice for him
// Bellringer's Slowdown: extra Damage to summons in % while it lasts
export const SLOWD = { sum: 100 };
export const TWIN = { wait: 5, sum: 2 };
Object.assign(ART, {
  a_furn: { cls: 'boiler', ic: 'art_furn', base: [100, 150], p: [100, 100], af: ['aoe', 'hpp'], more: 3, fx: {}, neg: [], t: () => `Your Heat can go up to ${FURN.max}%. Every 1% of Heat above 100% gives you ${FURN.up}% more damage and ${FURN.down}% less damage taken.` },
  a_last: { cls: 'lamp', ic: 'art_last', base: [150, 250], p: [100, 100], af: ['aspd', 'loh'], more: 3, fx: {}, neg: [], t: () => `Every Thrust puts a death stack on the monsters it hits, up to ${DEATH.n}. When one of your spells hits a monster with ${DEATH.n} stacks, it dies. A boss loses ${DEATH.boss * 100}% of its life instead.` },
  t_ace: { cls: '', ic: 'art_ace', p: [100, 100], fx: { bdmg: [100, 200] }, af: ['bdmg', 'aspd'], more: 3, no: ['crit', 'cdmg'], neg: [], bad: 'You can no longer land critical hits', t: () => 'Each basic attack hit does {{50-250|hit}}. It is a new roll every time.' },
  t_gear: { cls: '', ic: 'art_gear', p: [100, 100], fx: { sdmg: [100, 200] }, af: ['sdmg', 'cdr'], more: 3, neg: [], bad: 'You can only use the spell on Q', t: () => 'Your Q spell has 3 charges.' },
  t_dop: { cls: '', ic: 'art_dop', p: [100, 100], fx: { hpp: [30, 50] }, af: ['hpp', 'move'], more: 3, neg: [], t: () => `A copy of you fights at your side. He has your stats and your spells, and Damage to summons counts twice for him. If he dies, he comes back after ${TWIN.wait} seconds.` },
});
Object.assign(BASES, { a_furn: { slot: 'core', cls: 'boiler', name: 'Heart of the Furnace', imp: 'regen', iv: 100, art: 1 }, a_last: { slot: 'core', cls: 'lamp', name: 'The Last Flame', imp: 'bdmg', iv: 150, art: 1 }, t_ace: { slot: 't', name: 'Ace of Spades', art: 1 }, t_gear: { slot: 't', name: 'Broken Gear', art: 1 }, t_dop: { slot: 't', name: 'Doppelganger', art: 1 } });
Object.assign(ART, { t_stache: { cls: '', only: 1, ic: 'art_stache', p: [100, 100], fx: { hpp: [30, 50] }, af: ['hpp', 'thorns'], more: 3, neg: [], bad: 'A bigger hero is easier to hit', t: () => `Every kill in a wave makes you bigger, with ${HSTA.hp * 100}% more life and ${+(HSTA.red * 100).toFixed(1)}% less damage taken, up to ${HSTA.max} kills. A boss counts as ${HSTA.boss}. Back in town you are your normal size again.` } });
// Dead Beat: summons stay until you take it off. max = how many you can have, reach = how far from you they look for a fight
export const BEAT = { max: 10, reach: 13, every: 1.15 };
Object.assign(ART, { t_beat: { cls: '', ic: 'art_beat', p: [100, 100], fx: { summon: [200, 300], sas: [30, 50], smv: [30, 50], move: [15, 25] }, af: ['summon', 'sas', 'smv', 'move'], more: 3, neg: [], bad: `You cannot have more than ${BEAT.max} summons`, badH: 'You can keep only 1 Queen (2 with Two Queens). Dead Beat does not limit your wasps', t: () => 'Your summons cannot die and stay with you forever.' } });
BASES.t_beat = { slot: 't', name: 'Dead Beat', art: 1 };
// only: never a random drop. Hank drops the first one, Angry Hank the second one
Object.assign(BASES, { t_fluid: { slot: 't', name: 'Mustache Fluid', only: 1, ic: 'art_fluid' }, t_stache: { slot: 't', name: 'Hank\u2019s Mustache', art: 1, only: 1 } });
// Cloak of Elements: one Core in six versions. el = its damage type: everything you do becomes it, and the stats of the other types count for it
for (const k of TYK) { const e = EFK.find(q => EF[q].ty === k); ART['a_ck_' + k] = { cls: '', el: k, ty: k, ic: 'art_ck_' + k, base: [200, 300], p: [100, 100], fx: { ['c_' + e]: [20, 40] }, af: ['c_' + e], more: 3, neg: [], t: () => `All your spells and your basic attack do ${TY[k].n} damage. The damage, chance and duration you have for the other elements all count for ${TY[k].n}.` };
  BASES['a_ck_' + k] = { slot: 'core', cls: '', name: 'Cloak of ' + { phys: 'Blood', fire: 'Fire', cold: 'Ice', light: 'Lightning', pois: 'Poison', shad: 'Shadow' }[k], imp: 'd_' + k, iv: 200, art: 1 }; }
Object.assign(BASES, { a_dragon: { slot: 'core', cls: '', name: 'Dragon', imp: 'd_fire', iv: 250, art: 1 }, a_disc: { slot: 'core', cls: '', name: 'Disciple of Darkness', imp: 'sdmg', iv: 200, art: 1 } });
for (const [k, name] of [['r_flame', 'Rune of Flame'], ['r_blood', 'Rune of Blood'], ['r_frost', 'Rune of Frost'], ['r_storm', 'Rune of Storm'], ['r_venom', 'Rune of Venom'], ['r_shadow', 'Rune of Shadow']]) BASES[k] = { slot: 't', name, art: 1 };
Object.assign(BASES, { a_satan: { slot: 'core', cls: 'jack', name: 'Eyes of Satan', imp: 'cdmg', iv: 250, art: 1 }, a_ding: { slot: 'core', cls: 'bell', name: 'Ding Dong', imp: 'sdmg', iv: 200, art: 1 } });
// ---- Links: sets of four trinkets with a teal name. A part cannot be worn twice. Every part has the same fixed main stat, the rest is random.
// b = what 2, 3 and 4 different parts give
export const LINKS = {
  courier: { n: 'Hell\u2019s Courier', cls: 'jack', aura: 'wing', auraN: 'Black Wing', parts: ['lk_spur', 'lk_bag', 'lk_seal', 'lk_wing'], each: '+15% move speed for every part you wear', per: 15, b: { 3: 'Kickback has 2 charges.', 4: 'Flying through monsters drops a bomb on each one for {{250|parcel}}.' } },
  // no cls: every class can wear it
  holy: { n: 'Holy Light', cls: '', img: 'dlinks2', aura: 'holy', auraN: 'Holy', parts: ['lk_halo', 'lk_water', 'lk_beads', 'lk_bell'], b: { 2: '+25 life per basic attack hit.', 3: '+25 life per kill.', 4: 'Holy Aura: everything you heal yourself for also heals your mercenaries, summons and other players near you. All your healing is 15% stronger.' } },
  caster: { n: 'Spellcaster', cls: '', img: 'dlinks3', aura: 'arcane', auraN: 'Magic Circle', parts: ['lk_book', 'lk_hat', 'lk_cense'], b: { 2: '+100% critical damage.', 3: 'Your spells can be critical hits.' } },
  scav: { n: 'Scavenger', cls: '', img: 'dlinks4', aura: 'scrap', auraN: 'Golden Scrap', parts: ['lk_mag', 'lk_crow', 'lk_sack', 'lk_coin'], b: { 2: '+50% more item drops.', 3: '+50% chance of rarer loot.', 4: '+50% more item drops and +50% chance of rarer loot. You only get Legendary items or better: when a lower one rolls, you get nothing.' } },
};
// ---- Boilerheart's own Artifacts and sets (Beta 1.5). nu: they share one drop chance with the older ones, see artShare in game.js. All damage numbers are parts of his spell damage
export const BI = {
  tox: { dmg: 1, r: 3.2, max: 8, grow: .06, burst: 4 }, train: { t: 1, heat: 2, v: 12, turn: 2, hit: .4, drag: .25, max: 24 }, zero: { every: 6, r: 5.5, t: 2.5, hurt: .5 }, volc: { every: 3, n: 5, dmg: 2, r: 1.6, pool: 1.2, t: 4, slow: .1 },
  pact: { vent: .06, belch: .05, geyser: .04, forge: .04, valve: .04, regen: .5 }, hook: { r: 13, dmg: .08, max: 25 }, hole: { life: .2, r: 3.4, max: 12, dmg: 3, br: 2.2 }, dead: { n: 10, boss: .05, t: 7, heal: .3, every: 60 }, leak: { oil: .4, lit: 1.6, pop: 1, t: 7, lt: 3.5, r: 1, max: 40 }, nuke: { dmg: 1.5, r: 2.3, gen: 3, sec: 14 },
  debt: { red: .5, t: 4, mul: 3, cap: .4, low: .35, od: 5, every: 12, back: .01, max: .12, kill: .5 }, bank: { max: .5, low: .3 }, doll: { life: .08, boss: .01, r: 8 }, fine: { heal: .5, n: 3 },
  plague: { x: 100, r: 2.8, k: .7, sec: 16, n: 10, boss: .05, pool: 1.2, pr: 2.1, t: 5 }, giant: { hp: 30, big: 1.5, quake: .9, r: 2.8 }, hell: { t: 50, run: 2, every: 6, n: 50, pan: 20, burn: 2.5 },
};
const pct = v => Math.round(v * 100), BA = (ic, base, fx, af, bad, t, x = {}) => ({ cls: 'boiler', nu: 1, ic, ...(base ? { base } : {}), p: [100, 100], fx, af, more: 3, neg: [], ...(bad ? { bad } : {}), t, ...x });
Object.assign(ART, {
  a_toxic: BA('art_toxic', [250, 350], { c_tox: [20, 40] }, ['c_tox', 'aoe'], 'Lava Belch no longer makes lava', () => `Lava Belch becomes a toxic swamp that follows you until you die, for {{${pct(BI.tox.dmg)}|swamp/s}}. It grows with every monster that dies in it. Cast Lava Belch again to make it erupt for {{${pct(BI.tox.burst)}|swamp}}. All your Fire spells do Poison damage, and your Fire stats count for Poison.`, { ty: 'pois' }),
  a_train: BA('art_train', [200, 300], { move: [10, 20] }, ['move', 'cdr'], 'You cannot stop during the ride, and you turn slowly', () => `Vent turns you into a train. You run over everything, drag the monsters with you and explode at the end. The more Heat you have, the longer the ride, up to ${BI.train.t + BI.train.heat} seconds. You take half damage while you ride.`),
  a_zero: BA('art_zero', [250, 350], { c_freeze: [5, 10] }, ['c_freeze', 'aoe'], 'Getting hit gives you half as much Heat', () => `Your Heat turns ice cold: everything you do is Cold damage, and all your damage stats count for Cold. At 100% Heat you freeze every monster around you, and again every ${BI.zero.every} seconds while you stay at 100%.`, { ty: 'cold' }),
  a_volc: BA('art_volc', [200, 300], { c_burn: [20, 40] }, ['c_burn', 'hpp'], `${pct(BI.volc.slow)}% slower`, () => `Forgeskin never ends. Every ${BI.volc.every} seconds you throw lava rocks at the monsters around you, {{${pct(BI.volc.dmg)}|fireb}} each. They leave burning pools. Cast Forgeskin to erupt.`),
  a_pact: BA('art_pact', [200, 300], { lok: [60, 100] }, ['lok', 'hpp'], 'Life that comes back over time is halved', () => `Your spells cost life instead of Heat, and Vent always hits with full power. Every 1% of life you are missing gives you 1% more damage. Kills give you twice as much life. A spell can never kill you.`),
  t_hook: BA('art_hook', null, { sdmg: [80, 150] }, ['sdmg', 'aoe'], '', () => `Steamchain pulls every monster on the screen to one spot and smashes them together for {{100|schain}}. Every monster in the pile makes it ${pct(BI.hook.dmg)}% stronger, up to ${BI.hook.max} monsters.`),
  t_hole: BA('art_hole', null, { hpp: [20, 40] }, ['hpp', 'lok'], '', () => `While Swallow Fire burns, you eat normal monsters close to you that are under ${pct(BI.hole.life)}% life, up to ${BI.hole.max}. Your next Vent spits them out as bombs, {{${pct(BI.hole.dmg)}|fireb}} each.`),
  t_dead: BA('art_dead', null, { hpp: [30, 50] }, ['hpp', 'dred'], '', () => `When you would die, Meltdown starts by itself. Kill ${BI.dead.n} monsters, or take ${pct(BI.dead.boss)}% of a boss\u2019s life, before it ends and you live. If you do not, you die. Works once every ${BI.dead.every} seconds.`),
  t_leak: BA('art_leak', null, { d_fire: [100, 200] }, ['d_fire', 'move'], '', () => `You always leave a trail of boiling oil, {{${pct(BI.leak.oil)}|zone/s}}. Vent lights the whole trail at once: {{${pct(BI.leak.pop)}|fireb}}, then {{${pct(BI.leak.lit)}|zone/s}}.`),
  t_bank: BA('art_bank', null, { hpp: [20, 40] }, ['hpp', 'lok'], '', () => `Healing you do not need goes into the bank, up to ${pct(BI.bank.max)}% of your life. When you drop under ${pct(BI.bank.low)}% life, you get all of it at once.`),
  t_doll: BA('art_doll', null, { sdmg: [80, 150] }, ['sdmg', 'cdr'], '', () => `Every spell you cast takes ${pct(BI.doll.life)}% of its life from the closest monster (boss: ${pct(BI.doll.boss)}%). If your spells cost life, that monster pays instead of you. If no monster is close, you pay.`),
  t_fine: BA('art_fine', null, { dred: [11, 16] }, ['dred', 'hpp'], `After that, your next ${BI.fine.n} spells cost double`, () => `Once per wave, when a hit would kill you, you go back to ${pct(BI.fine.heal)}% life instead.`),
  t_nuke: BA('art_nuke', null, { c_burn: [30, 50] }, ['c_burn', 'x_burn'], '', () => `Every monster you burn becomes radioactive. When it dies it explodes for {{${pct(BI.nuke.dmg)}|fireb}} and makes the monsters it hits radioactive too, up to ${BI.nuke.gen} times in a row.`),
});
Object.assign(BASES, { a_toxic: { slot: 'core', cls: 'boiler', name: 'Toxic Waste Barrel', imp: 'd_pois', iv: 250, art: 1 }, a_train: { slot: 'core', cls: 'boiler', name: 'The Runaway Train', imp: 'sdmg', iv: 200, art: 1 }, a_zero: { slot: 'core', cls: 'boiler', name: 'Absolute Zero', imp: 'd_cold', iv: 250, art: 1 }, a_volc: { slot: 'core', cls: 'boiler', name: 'Walking Volcano', imp: 'd_fire', iv: 200, art: 1 }, a_pact: { slot: 'core', cls: 'boiler', name: 'Pact with the Furnace', imp: 'sdmg', iv: 200, art: 1 } });
for (const [k, name] of [['t_hook', 'Meat Hook'], ['t_hole', 'Black Hole Stomach'], ['t_dead', 'Dead Man\u2019s Switch'], ['t_leak', 'Leaking Pipe'], ['t_nuke', 'Nuclear Core Sample'], ['t_bank', 'Blood Bank'], ['t_doll', 'Voodoo Doll'], ['t_fine', 'The Fine Print']]) BASES[k] = { slot: 't', cls: 'boiler', name, art: 1 };
Object.assign(LINKS, {
  plague: { n: 'Plague Doctor', cls: 'boiler', nu: 1, img: 'dlinks5', aura: 'plague', auraN: 'Plague', parts: ['lk_mask', 'lk_leech', 'lk_vial', 'lk_lant'], b: { 2: `+${BI.plague.x}% Toxicity damage.`, 3: 'Monsters with Toxicity infect the monsters next to them.', 4: `Your basic attack does Poison damage and always causes Toxicity, up to ${BI.plague.n} stacks. A monster with ${BI.plague.n} stacks melts into a pool that poisons the others for {{${pct(BI.plague.pool)}|swamp/s}}. A boss loses ${pct(BI.plague.boss)}% of its life instead.` } },
  giant: { n: 'The Iron Giant', cls: 'boiler', nu: 1, img: 'dlinks6', aura: 'iron', auraN: 'Iron', parts: ['lk_skull', 'lk_fist', 'lk_plate', 'lk_bolt'], b: { 2: `+${BI.giant.hp}% life.`, 3: '50% bigger, and you cannot be stunned or rooted.', 4: `You are a giant robot. Every step is an earthquake for {{${pct(BI.giant.quake)}|wave}}, and your basic attack hits everything around you.` } },
  debt: { n: 'Blood Debt', cls: 'boiler', nu: 1, img: 'dlinks8', aura: 'debt', auraN: 'Blood Debt', parts: ['lk_ledg', 'lk_quill', 'lk_bcoin', 'lk_key'], b: { 2: `The less life you have, the less damage you take, up to ${pct(BI.debt.red)}% less.`, 3: `Life that your spells cost comes back as a shield ${BI.debt.mul} times as big, for ${BI.debt.t} seconds.`, 4: `Under ${pct(BI.debt.low)}% life you go into Overdraft for ${BI.debt.od} seconds: you cannot die, your spells are free, and every hit gives you ${pct(BI.debt.back)}% of your life, up to ${pct(BI.debt.max)}% a second. Once every ${BI.debt.every} seconds, and every kill makes it ready ${BI.debt.kill} seconds sooner.` } },
  hell: { n: 'Hell\u2019s Kitchen', cls: 'boiler', nu: 1, img: 'dlinks7', aura: 'grill', auraN: 'Hot Plate', parts: ['lk_cleav', 'lk_pepp', 'lk_chef', 'lk_pot'], b: { 2: `+${BI.hell.t}% Burning time.`, 3: `Monsters that burn run at other monsters and set them on fire.`, 4: `For every ${BI.hell.n} burning monsters that die, a giant pan falls from the sky and hits everything on the screen for {{${pct(BI.hell.pan)}|wave}}.` } },
});
for (const [k, name, link, imp, iv] of [['lk_mask', 'Beak Mask', 'plague', 'd_pois', 40], ['lk_leech', 'Leech Jar', 'plague', 'd_pois', 40], ['lk_vial', 'Rotten Vial', 'plague', 'd_pois', 40], ['lk_lant', 'Black Lantern', 'plague', 'd_pois', 40], ['lk_skull', 'Iron Skull', 'giant', 'hpp', 10], ['lk_fist', 'Piston Fist', 'giant', 'hpp', 10], ['lk_plate', 'Boiler Plate', 'giant', 'hpp', 10], ['lk_bolt', 'Titan Bolt', 'giant', 'hpp', 10], ['lk_ledg', 'Red Ledger', 'debt', 'hpp', 12], ['lk_quill', 'Bone Quill', 'debt', 'hpp', 12], ['lk_bcoin', 'Blood Coin', 'debt', 'hpp', 12], ['lk_key', 'Collector\u2019s Key', 'debt', 'hpp', 12], ['lk_cleav', 'Burning Cleaver', 'hell', 'c_burn', 10], ['lk_pepp', 'Devil\u2019s Pepper', 'hell', 'c_burn', 10], ['lk_chef', 'Chef\u2019s Hat', 'hell', 'c_burn', 10], ['lk_pot', 'Bone Stew', 'hell', 'c_burn', 10]]) BASES[k] = { slot: 't', name, imp, iv, link };
// ---- Town Sets (Beta 2.22): green sets for waves 1 to 100. low: they drop outside Delirium, at your own level, and have no aura. Each class finds the three for everybody and its own one
export const LS = {
  coin: { every: 10 }, night: { hp: 15, under: .3, sh: .3, t: 8 }, wx: { slow: .1, t: 3, k: .3, up: .15, every: 5, n: 3, dmg: 1.5, r: 11 }, kettle: { heat: 15, dps: .6, t: 3, r: 2.6 }, sunday: { mark: 50 },
  boots: { r: 3.2, t: 2, k: .4, kb: 7 }, lights: { crit: 25, cut: 2 }, bolts: { hp: 20, every: 8, dmg: 2, r: 12 }, picnic: { every: 3 }, puppet: { fear: 25, dmg: 60 },
  // chance for a part: norm is for a whole wave, shared by all its monsters. go: the chance that the next part belongs to a set you have started
  drop: { wave: .2, elite: .03, boss: .5, go: .6 },
};
Object.assign(LINKS, {
  coin: { n: 'Loose Change', cls: '', low: 1, parts: ['ls_penny', 'ls_purse'], b: { 2: `Every ${LS.coin.every}th kill drops extra wood, stone or iron.` } },
  night: { n: 'Night Shift', cls: '', low: 1, parts: ['ls_lamp', 'ls_keys', 'ls_club'], b: { 2: `+${LS.night.hp}% life.`, 3: `Once per wave, when a hit leaves you under ${pct(LS.night.under)}% life, you get a shield worth ${pct(LS.night.sh)}% of your life for ${LS.night.t} seconds.` } },
  wx: { n: 'Bad Weather', cls: '', low: 1, parts: ['ls_vane', 'ls_cloud', 'ls_umbr', 'ls_baro'], b: { 2: `Your damage has a ${pct(LS.wx.slow)}% chance to slow monsters by ${pct(LS.wx.k)}% for ${LS.wx.t} seconds.`, 3: `Slowed monsters take ${pct(LS.wx.up)}% more damage.`, 4: `Every ${LS.wx.every} seconds, lightning strikes up to ${LS.wx.n} slowed monsters for {{${pct(LS.wx.dmg)}|storm}}.` } },
  kettle: { n: 'Tea Kettle', cls: 'boiler', low: 1, parts: ['ls_kettle', 'ls_cup', 'ls_tea'], b: { 2: `+${LS.kettle.heat}% Heat gained.`, 3: `Vent at 100% Heat leaves the ground in front of you burning for ${LS.kettle.t} seconds. It does {{${pct(LS.kettle.dps)}|zone/s}}.` } },
  sunday: { n: 'Sunday Service', cls: 'bell', low: 1, parts: ['ls_hymn', 'ls_rope', 'ls_candle'], b: { 2: `+${LS.sunday.mark}% bell mark duration.`, 3: 'Marked monsters that survive Toll get a new mark.' } },
  boots: { n: 'Bouncy Boots', cls: 'jack', low: 1, parts: ['ls_boot', 'ls_spring'], b: { 2: `When you land after Kickback, you push the monsters around you away and slow them by ${pct(LS.boots.k)}% for ${LS.boots.t} seconds.` } },
  lights: { n: 'Lights Out', cls: 'lamp', low: 1, parts: ['ls_snuff', 'ls_match', 'ls_blind'], b: { 2: `+${LS.lights.crit}% critical damage.`, 3: `Every kill from the dark makes Snuff ready ${LS.lights.cut} seconds sooner.` } },
  bolts: { n: 'Spare Bolts', cls: 'scrap', low: 1, parts: ['ls_jar', 'ls_oil', 'ls_tool'], b: { 2: `+${LS.bolts.hp}% life for Big Tom.`, 3: `Every ${LS.bolts.every} seconds, Big Tom throws a giant wrench through a line of monsters for {{${pct(LS.bolts.dmg)}|sum:phys}}.` } },
  picnic: { n: 'Picnic', cls: 'hive', low: 1, parts: ['ls_basket', 'ls_jam'], b: { 2: `When a monster hits you, a free wasp hatches. Once every ${LS.picnic.every} seconds.` } },
  puppet: { n: 'Puppet Show', cls: 'illus', low: 1, parts: ['ls_string', 'ls_pmask', 'ls_hand'], b: { 2: `+${LS.puppet.fear}% Fear time.`, 3: `A scared monster that dies becomes a paper copy of you that bursts for {{${LS.puppet.dmg}|paper}}.` } },
});
for (const [k, name, link] of [['ls_penny', 'Lucky Penny', 'coin'], ['ls_purse', 'Torn Purse', 'coin'], ['ls_lamp', 'Watchman\u2019s Lamp', 'night'], ['ls_keys', 'Ring of Keys', 'night'], ['ls_club', 'Watchman\u2019s Club', 'night'], ['ls_vane', 'Weather Vane', 'wx'], ['ls_cloud', 'Bottled Cloud', 'wx'], ['ls_umbr', 'Broken Umbrella', 'wx'], ['ls_baro', 'Old Barometer', 'wx'], ['ls_kettle', 'Copper Kettle', 'kettle'], ['ls_cup', 'Chipped Cup', 'kettle'], ['ls_tea', 'Tin of Black Tea', 'kettle'], ['ls_hymn', 'Hymn Book', 'sunday'], ['ls_rope', 'Bell Rope', 'sunday'], ['ls_candle', 'Altar Candle', 'sunday'], ['ls_boot', 'Old Boot', 'boots'], ['ls_spring', 'Mattress Spring', 'boots'], ['ls_snuff', 'Candle Snuffer', 'lights'], ['ls_match', 'Wet Matches', 'lights'], ['ls_blind', 'Blindfold', 'lights'], ['ls_jar', 'Jar of Bolts', 'bolts'], ['ls_oil', 'Oil Can', 'bolts'], ['ls_tool', 'Pocket Wrench', 'bolts'], ['ls_basket', 'Picnic Basket', 'picnic'], ['ls_jam', 'Jar of Jam', 'picnic'], ['ls_string', 'Tangled Strings', 'puppet'], ['ls_pmask', 'Paper Mask', 'puppet'], ['ls_hand', 'Wooden Hand', 'puppet']]) BASES[k] = { slot: 't', name, link };
export const LSI = Object.keys(BASES).filter(k => k.startsWith('ls_')); // their places in a/lsets.webp, 7 in a row
// waves that are too easy let you skip some. left: the part of the time that was left (boss: in a boss wave), lo: the least life you had, n: how many waves. row: easy waves in a row before it asks. from: the first wave that counts
export const SKIP = { from: 5, row: 2, L: [{ left: .65, boss: .82, lo: .97, n: 4 }, { left: .6, boss: .78, lo: .88, n: 2 }], mats: .5 };
// what a worn item changes about a spell, shown in the text of that spell
export const SPNOTE = { a_toxic: { belch: 'A toxic swamp that follows you until you die. Cast it again to make it erupt. Your path still counts: Hiccups makes it 25% bigger, Hard Crust turns monsters to stone when it erupts, and Lava Bath heals you in it.' }, a_train: { vent: 'You turn into a train and explode at the end.' }, a_volc: { forge: 'It never ends. Cast it to erupt.' }, t_hook: { schain: 'Pulls every monster on the screen into one pile.' }, t_hole: { swallow: 'Eats weak monsters for your next Vent.', vent: 'Spits out the monsters you ate as bombs.' }, t_leak: { vent: 'Lights your trail of oil.' } };
export const HOLY = { loh: 25, lok: 25, heal: 1.15, r: 7 };
Object.assign(BASES, Object.fromEntries([['lk_spur', 'Burning Spur'], ['lk_bag', 'Ember Satchel'], ['lk_seal', 'Sealed Contract'], ['lk_wing', 'Black Wing']].map(([k, name]) => [k, { slot: 't', name, imp: 'move', iv: 15, link: 'courier' }])), Object.fromEntries([['lk_halo', 'Saint\u2019s Halo'], ['lk_water', 'Holy Water'], ['lk_beads', 'Prayer Beads'], ['lk_bell', 'Angel\u2019s Bell']].map(([k, name]) => [k, { slot: 't', name, link: 'holy' }])), { lk_mag: { slot: 't', name: 'Scrap Magnet', link: 'scav' }, lk_crow: { slot: 't', name: 'Rusty Crowbar', link: 'scav' }, lk_sack: { slot: 't', name: 'Loot Sack', link: 'scav' }, lk_coin: { slot: 't', name: 'Magpie Coin', link: 'scav' }, lk_book: { slot: 't', name: 'Spellbook', imp: 'sdmg', iv: 25, link: 'caster' }, lk_hat: { slot: 't', name: 'Wizard Hat', imp: 'cdr', iv: 15, link: 'caster' }, lk_cense: { slot: 't', name: 'Incense', imp: 'aoe', iv: 15, link: 'caster' } });
// items in Delirium: the chance that a monster drops one, and what it is. Better loot chance raises Epic and Legendary
export const DDROP = { norm: .01, elite: .1, boss: 1, leg: .05, epic: .25 };
export const LINKC = { norm: .0004, elite: .006, boss: .1 };
export const ARTC = { norm: .0001, elite: .0015, boss: .03 };
// what drops in Delirium. The chances are for one normal demon, one elite, one boss. c is the light, h the text color
export const CRY = {
  crystal: { n: 'Delirium Crystal', c: [1.9, .5, 3], h: '#d9a6ff', norm: .0006, elite: .006, boss: .06 },
  mythic: { n: 'Mythic Crystal', c: [.3, 2.4, 1.7], h: '#7dffd8', norm: .0009, elite: .009, boss: .09 },
  divine: { n: 'Divine Crystal', c: [3, 2, .6], h: '#ffe08a', norm: .0003, elite: .003, boss: .03 },
}, CRYK = Object.keys(CRY), CRYLV = .05; // every Delirium level adds 5% to the chance of all crystals: level 20 doubles it, level 100 makes it 6 times higher
// The Furnace: del = his wave in Delirium. dr = damage reduced, drB = when his door is broken (under `broke` of his life). open = seconds the door stays open, full = how tired he gets first. time = seconds for the whole wave
export const DRAKE = { del: 20, time: 240, sc: 1.55, dr: .9, drB: .5, broke: .3, open: 6, full: 3, flyCd: 24, breath: 9, sweep: .95, stomp: 4.6, tail: 5.6, ball: 1.9, line: 1.25, dive: 1.9, burn: .35, two: .35 };
// what counts as a fire item, besides Dragon, Rune of Flame and Cloak of Fire
export const FIREI = ['a_furn', 'a_volc', 'a_train', 't_leak', 't_nuke', 'a_satan'];
// Hank: his waves, how far he hits (a base + a part that follows his size), and the numbers of each attack
export const HANK = { gift: { hank: 't_fluid', ahank: 't_stache' }, wave: 50, del: 50, flop: [1.7, 1.1], chase: 9, lock: .85, ring: 1.55, waveT: .7, hops: 3, hop: [.95, .62], reach: 5.6, spin: 5, ball: .62, ballA: .52, base: .5, link: .27, roll: 7.5, free: .3, stun: .9, flexNeed: .035, flexHeal: .07, flexCd: 20 };
export const BOSSES = ['butcher', 'queen', 'colossus'], DBOSSES = ['dlord', 'dmother', 'dgod'];
export const ELITE = { swift: { n: 'Overpressured', c: [1, .75, .2], spd: 1.4, hp: 2.2 }, iron: { n: 'Ironclad', c: [.6, .7, 1], hp: 4, red: .3 }, volatile: { n: 'Volatile', c: [1, .3, .1], hp: 2.4 }, arc: { n: 'Arc-touched', c: [.3, .7, 1], hp: 2.4 }, vamp: { n: 'Bloodfed', c: [1, .1, .15], hp: 2.8 } };
export const RES = { tree: { hp: 4, give: 'wood', n: 3, r: .32 }, rock: { hp: 5, give: 'stone', n: 2, r: .75 }, iron: { hp: 6, give: 'iron', n: 2, r: .7 } };
export const MATS = ['wood', 'stone', 'iron'];
// in Delirium the same four resources have new names and looks. The keys stay the same everywhere in the code
export const DRES = { wood: { n: 'Eradium Logs', c: [.25, .85, 1.2] }, stone: { n: 'Mythic Stones', c: [.15, 1, .65] }, iron: { n: 'Divine Ingots', c: [1.2, .8, .25] }, coal: { n: 'Delirium Fragments', c: [.75, .3, 1.2] } };
// Delirium: this many of a resource turn into a crystal by themselves. No k: a random one
export const DTRADE = { wood: { n: 1000 }, stone: { n: 1000, k: 'mythic' }, iron: { n: 1000, k: 'divine' }, coal: { n: 100, k: 'crystal' } };
export const TNAMES = ['Peddler', 'Merchant', 'Trade Baron', 'Merchant Prince'];

/* ================= spell paths =================
   A spell at level 5 opens three paths. Only one can have points, up to 5. The text gives the numbers for n points */
export const PATH_MAX = 5, PATH_LVL = 5;
// {{percent|what}} turns into the real damage: 1982 Fire damage (500% spell damage). See dmgT in game.js
const dm = (v, w) => `{{${v}|${w}}}`, pn = n => Math.max(1, n) - 1, P1 = v => +v.toFixed(1);
export const PATHS = {
  vent: [
    ['Pressure Jet', n => `A narrow jet with 25% less reach and ${100 + 15 * pn(n)}% more damage.`],
    ['Backdraft', n => `Always a full circle with ${50 + 5 * pn(n)}% more range. Pulls every monster it hits to you. ${50 - 5 * pn(n)}% less damage.`],
    ['Open Valve', n => `Hold to breathe fire where you aim${pn(n) ? `, with ${15 * pn(n)}% more damage` : ''}. Burns 10% Heat a second and has no cooldown.`]],
  schain: [
    ['Chain Gang', n => `The monsters stay chained together for ${8 + pn(n)}s and share ${40 + 5 * pn(n)}% of the damage they take.`],
    ['Harpoon', n => `Hooks one monster and pulls you to it. You land with a slam: ${dm(150 + 30 * pn(n), 'schain')} around you, a 0.6s stun and a taunt.`],
    ['Hot Iron', n => `The chains burn the monsters for ${6 + pn(n)}s. You gain ${P1(1.5 + .3 * pn(n))}% Heat a second for each one burning.`]],
  swallow: [
    ['Spit It Back', n => `Every shot you eat flies back at the monster that fired it, for ${dm(120 + 30 * pn(n), 'sp')}.`],
    ['Bonfire', n => `The fire is twice as big and burns ${150 + 40 * pn(n)}% harder, but eats no shots.`],
    ['Iron Stomach', n => `Every shot you eat also heals you for ${P1(2 + .5 * pn(n))}% of your max life.`]],
  belch: [
    ['Hiccups', n => `You hiccup 3 more small puddles, each under another monster. They do ${50 + 5 * pn(n)}% of the damage.`],
    ['Hard Crust', n => `At the end the lava turns to stone. Monsters inside are stuck for 2s, then the stone breaks for ${dm(200 + 40 * pn(n), 'sp')}. Bosses are slowed.`],
    ['Lava Bath', n => `Stand in it yourself: you heal ${P1(3 + .3 * pn(n))}% of your max life and gain 5 Heat every second.`]],
  geyser: [
    ['Long Crack', n => `The ground breaks open in a line where you aim: 10 wider geysers, one behind the other.${pn(n) ? ` They do ${8 * pn(n)}% more damage.` : ''}`],
    ['Hot Spring', n => `Every hole keeps steaming for 4s. It does ${dm(40 + 8 * pn(n), 'sp/s')} to monsters on it.`],
    ['Hard Landing', n => `Monsters fly twice as high. When they fall down, they and everyone around them take ${dm(100 + 20 * pn(n), 'sp:phys')}. Bosses do not fly.`]],
  potato: [
    ['Nobody Wants It', n => `It jumps 6 more times${pn(n) ? `, and each jump makes it ${P1(15 + 1.5 * pn(n))}% stronger` : ''}.`],
    ['Play Catch', n => `At the end it flies back to you. Your next one within 15s starts as hot as this one ended, up to ${10 + pn(n)} jumps.`],
    ['Mashed Potato', n => `At the end it breaks into 4 small ones. Each jumps 3 more times for ${50 + 5 * pn(n)}% of the damage.`]],
  forge: [
    ['Short Fuse', n => `Press it again to explode when you want.${pn(n) ? ` The explosion does ${15 * pn(n)}% more damage.` : ''}`],
    ['Living Statue', n => `You cannot walk, but you take 90% less damage and every monster near you attacks you.${pn(n) ? ` The explosion does ${20 * pn(n)}% more damage.` : ''}`],
    ['Thick Crust', n => `No explosion. The armor turns into a shield of ${Math.round(15 * (1 + .1 * pn(n)))}% of your max life, more for every hit you took, up to ${Math.round(35 * (1 + .1 * pn(n)))}%. Lasts 8s.`]],
  melt: [
    ['Critical Mass', n => `Ends in a giant explosion of ${dm(500 + 100 * pn(n), 'sp')}. Each kill makes it 10% stronger, up to 3 times the damage.`],
    ['Endless Burn', n => `Each kill makes it last ${P1(.5 + .1 * pn(n))}s longer, up to 10s more.`],
    ['Phoenix', n => `Starts by itself when you would die and brings you back with ${30 + 5 * pn(n)}% life. It costs no life, but you cannot start it yourself.`]],
  // ---- Bellringer ----
  shackle: [
    ['Heavy Chains', n => `The link shares ${60 + 5 * pn(n)}% of the damage instead of 30%, but there is no stun.`],
    ['Tight Leash', n => `Pulls all the linked monsters into one pile in front of you.${pn(n) ? ` Shackle does ${40 * pn(n)}% more damage.` : ''}`],
    ['Last Breath', n => `When a linked monster dies, the others are stunned for ${P1(1 + .15 * pn(n))}s.`]],
  toll: [
    ['Death Knell', n => `Marked monsters left under ${20 + 3 * pn(n)}% life die at once. A marked boss that low takes 5 times the damage instead of 3.`],
    ['Shatter', n => `Every mark it uses explodes and does ${dm(25 + 5 * pn(n), 'toll')} to the monsters around.`],
    ['Tolling Steps', n => `Toll rings by itself once a second, ${4 + pn(n)} times, wherever you walk. Each ring does ${dm(40 + 5 * pn(n), 'tollr')}.`]],
  hour: [
    ['Midnight', n => `When the clock ends it strikes everything inside for ${dm(300 + 60 * pn(n), 'sp')}.`],
    ['Pocket Watch', n => `The clock follows you, but it is ${45 - 5 * pn(n)}% smaller.`],
    ['Clock Hands', n => `Two giant hands spin around and cut monsters for ${dm(60 + 15 * pn(n), 'sp')} each time they pass.`]],
  hush: [
    ['Dead Silence', n => `Silenced monsters take ${30 + 5 * pn(n)}% more damage.`],
    ['Quiet Room', n => `Makes a silent zone of ${P1(4.5 + .3 * pn(n))}m where you aim. Monsters inside cannot attack or cast, and shots that enter it disappear. Needs no marks.`],
    ['Whisper', n => `Needs no marks. Silences every monster within ${P1(6 + .4 * pn(n))}m of you, but only for ${60 + 5 * pn(n)}% as long.`]],
  rewind: [
    ['Borrowed Army', n => `Takes 3 monsters at once. Each one does ${25 - 5 * pn(n) ? `${25 - 5 * pn(n)}% less damage` : 'full damage'}.`],
    ['Bodyguard', n => `The monster stays next to you and the others attack it first. It has ${3 + pn(n)} times its life.`],
    ['Bell Bearer', n => `Its hits put bell marks on monsters.${pn(n) ? ` It does ${15 * pn(n)}% more damage.` : ''}`]],
  brope: [
    ['Back and Forth', n => `For 3s after you land you can use it again to swing back to where you started, without a cooldown.${pn(n) ? ` The extra swings do ${10 * pn(n)}% more damage.` : ''}`],
    ['Come Along', n => `You catch the first 3 monsters you kick and drop them in one pile where you land. Not bosses.${pn(n) ? ` The kicks do ${8 * pn(n)}% more damage.` : ''}`],
    ['Ring Ring', n => `The rope hangs on a bell. It rings when you start and when you land. Each ring does ${dm(80 + 15 * pn(n), 'sp:light')} to everyone around you.`]],
  bdrop: [
    ['Hit It', n => `Hit the bell with your hammer. Each hit makes it ring for ${dm(60 + 10 * pn(n), 'sp:light')} to everyone around it.`],
    ['Full House', n => `Up to 4 marked monsters fit inside.${pn(n) ? ` They take ${10 * pn(n)}% more damage when the bell lifts.` : ''}`],
    ['Church Tower', n => `3 smaller bells fall on other marked monsters and use up their marks. Each does ${50 + 5 * pn(n)}% of the damage and stuns for 0.5s.`]],
  slowd: [
    ['Full Stop', n => `Every monster on the map is completely frozen for ${P1(5 + .5 * pn(n))}s, instead of slowed. Bosses for half of that.`],
    ['Funeral March', n => `Each kill makes it last ${P1(.5 + .1 * pn(n))}s longer, up to 10s more.`],
    ['Second Chance', n => `If you would die while it is active, time turns back and you are at full life again. Once per use.${pn(n) ? ` It lasts ${pn(n)}s longer.` : ''}`]],
  // ---- Powderjack ----
  kickb: [
    ['Cannonball', n => `You fly ${P1(7 + .4 * pn(n))}m forward instead, straight through the monsters, and hit everything on the way${pn(n) ? ` for ${12 * pn(n)}% more damage` : ''}. You cannot be hit while you fly.`],
    ['Double Barrel', n => `You can use it twice before the cooldown starts, but each blast does ${35 - 5 * pn(n)}% less damage. The second one waits up to 4s.`],
    ['Sticky Bomb', n => `Also drops a bomb where you stood. It explodes 1s later for ${dm(60 + 10 * pn(n), 'kickb')}.`]],
  ptrail: [
    ['Powder Kegs', n => `Throws 4 barrels where you aim instead of leaving a trail. Shoot one and they all blow up in a chain. Each barrel does ${dm(160 + 25 * pn(n), 'pop')}.`],
    ['Ring of Fire', n => `If your trail closes a circle, everything inside explodes for ${dm(300 + 50 * pn(n), 'pop')}, and the trail lights up. You run 20% faster while you leave the trail.`],
    ['Wildfire', n => `Monsters burned by the powder keep burning for ${P1(4 + .5 * pn(n))}s and set fire to every monster they touch. This fire does ${dm(70 + 10 * pn(n), 'trail')}.`]],
  skysh: [
    ['Carpet Bomb', n => `Drops bombs along the whole way you fly. Each one does ${dm(25 + 5 * pn(n), 'skysh')}.`],
    ['Bounce', n => `Jump again within 2s of landing, up to 2 more times. These jumps reach ${P1(5 + .3 * pn(n))}m and do ${dm(60 + 8 * pn(n), 'skysh')}.`],
    ['Heavy Boots', n => `Your landing stuns every monster it hits for ${P1(1.5 + .15 * pn(n))}s. Not bosses.`]],
  lastb: [
    ['Dragon Breath', n => `Every shot sets monsters on fire for ${dm(70 + 12 * pn(n), 'burn')} and does full damage at any distance.`],
    ['Gun Dance', n => `You move ${40 + 4 * pn(n)}% faster and shoot by yourself at the closest monster. Hold the attack to aim yourself.`],
    ['Four Barrels', n => `Every shot also fires behind you and to both sides, for ${dm(50 + 8 * pn(n), 'legs')}.`]],
  // ---- The Illusionist ----
  boo: [
    ['Echo', n => `He screams again 1.2s later. The echo does ${60 + 8 * pn(n)}% of the damage and reaches 60% farther.`],
    ['Long Night', n => `This Fear lasts ${P1(1.5 + .3 * pn(n))}s longer and reaches 15% farther.`],
    ['Face in the Dark', n => `Only scares what is in front of you, but reaches twice as far and does ${100 + 20 * pn(n)}% more damage.`]],
  paper: [
    ['Paper Army', n => `2 more copies appear around the first one. They burst for ${50 + 5 * pn(n)}% of the damage.`],
    ['Paper Cuts', n => `The copy throws 3 paper blades a second. Each one does ${dm(60 + 12 * pn(n), 'sp:shad')}.`],
    ['Now You See Me', n => `Monsters cannot see you for ${P1(1.5 + .2 * pn(n))}s after it, and your next hit does double damage.`]],
  panic: [
    ['Chain Panic', n => `The explosions also scare every monster they hit for ${P1(2 + .3 * pn(n))}s.`],
    ['Stampede', n => `The monsters run farther and trample everything in their way for ${dm(100 + 20 * pn(n), 'sp:shad')}.`],
    ['Heart Stop', n => `The explosions are 30% bigger and do ${25 + 6 * pn(n)}% more damage.`]],
  sheep: [
    ['Flock', n => `${2 + Math.floor(n / 2)} more monsters close to it become sheep too.`],
    ['Ticking Sheep', n => `After 2.5s the sheep explodes by itself for ${dm(250 + 50 * pn(n), 'sp:shad')}.`],
    ['Heavy Toy', n => `A kicked sheep stays a sheep, so you can kick it again. It does ${25 + 7 * pn(n)}% more damage.`]],
  wface: [
    ['New Face', n => `When it dies or gets its own face back, your face jumps to another monster. ${1 + Math.floor(n / 2)} time${n > 1 ? 's' : ''}.`],
    ['Wanted', n => `The monster takes ${40 + 6 * pn(n)}% more damage from everything.`],
    ['Explosive Face', n => `At the end the face explodes for ${dm(300 + 60 * pn(n), 'sp:shad')}.`]],
  dream: [
    ['Two Nightmares', n => `Two nightmares come out. Each one does ${60 + 5 * pn(n)}% of the damage.`],
    ['Night Terror', n => `The nightmare\u2019s hits scare monsters for ${P1(1.5 + .2 * pn(n))}s.`],
    ['Sleep Tight', n => `The monster sleeps 2s longer and takes ${50 + 8 * pn(n)}% more damage while it sleeps.`]],
  room: [
    ['Second Room', n => `The walls close a second time for ${50 + 6 * pn(n)}% of the damage.`],
    ['Big Room', n => `The room is ${30 + 5 * pn(n)}% bigger.`],
    ['Haunted Room', n => `The hands scratch everything inside for ${dm(80 + 15 * pn(n), 'sp:shad/s')}, and what survives is scared for 3s.`]],
  realme: [
    ['Bottomless', n => `Every bite makes you do ${6 + pn(n)}% more damage until the end, up to 10 times.`],
    ['Never Wake Up', n => `Each kill adds ${P1(.4 + .08 * pn(n))}s, up to 15s more.`],
    ['Too Many Arms', n => `Your claws hit all around you and do ${5 + 3 * pn(n)}% more damage.`]],
  // ---- Scrapfather ----
  wake: [
    ['Twin Toms', n => `Two smaller Toms fight for you. Each one has ${60 + 4 * pn(n)}% of the damage and life.`],
    ['Heavy Steps', n => `Every step Big Tom takes shakes the ground and does ${dm(35 + 8 * pn(n), 'sum')} around him.`],
    ['Guard Dog', n => `Big Tom taunts every monster near him, and he takes ${50 + 4 * pn(n)}% of the damage that would hit you.`]],
  fluid: [
    ['Leaking Tank', n => `Big Tom leaves a trail of fluid where he walks. It stays 4s and does ${dm(50 + 10 * pn(n), 'sum/s')}. Empty, it is hot oil that does Physical damage.`],
    ['Both Taps', n => `Cold and Poison run at the same time. Every hit does both, each with ${60 + 4 * pn(n)}% of the damage.`],
    ['Pressure Blast', n => `The spray reaches 60% farther, always causes its effect${pn(n) ? ` and does ${20 * pn(n)}% more damage` : ''}.`]],
  parts: [
    ['Master Smith', n => `Every weapon gets better. The hammer stuns ${P1(.8 + .15 * pn(n))}s longer, the bardiche cuts all around him, and the cannon shoots 3 balls with ${50 + 5 * pn(n)}% damage each.`],
    ['Quick Hands', n => `The next 3 hits after a switch do double damage, not only the first.${pn(n) ? ` They do ${10 * pn(n)}% more.` : ''}`],
    ['Throw It Away', n => `Big Tom throws the old weapon at the monsters before he takes the new one. It does ${dm(300 + 60 * pn(n), 'tom')} around it.`]],
  aboard: [
    ['Full Steam', n => `You run ${20 + 4 * pn(n)}% faster inside, and every monster you run into takes ${dm(80 + 20 * pn(n), 'sum')} and flies away.`],
    ['Eject', n => `At the end you fly out and Big Tom explodes for ${dm(600 + 120 * pn(n), 'sum')}. Then he is rebuilt at once, with full life.`],
    ['Overtime', n => `Each kill adds ${P1(.5 + .1 * pn(n))}s, up to 15s more.`]],
  magnet: [
    ['Junkyard', n => `The scrap sticks to Big Tom for 8s. For each monster he pulls he does ${P1(4 + .4 * pn(n))}% more damage and takes 3% less, up to 10 times. A boss counts as 5.`],
    ['Flip the Poles', n => `After the slam he throws them all away. Monsters that crash into each other take ${dm(150 + 30 * pn(n), 'sum')}.`],
    ['Heavy Field', n => `The magnet stays on for 5s. Monsters close to it are slower and take ${20 + 2 * pn(n)}% more damage from everything.`]],
  swap: [
    ['Two Doors', n => `For 4s you can use it again and swap back, for free.${pn(n) ? ` The second swap does ${10 * pn(n)}% more damage.` : ''}`],
    ['Hot Exchange', n => `Both spots burn for 4s. The fire does ${dm(80 + 16 * pn(n), 'sum:fire/s')}.`],
    ['Scarecrow', n => `You leave a copy of yourself made of scrap. Monsters attack it for 3s, then it explodes for ${dm(250 + 50 * pn(n), 'sum')}.`]],
  roller: [
    ['Snowball', n => `He gets ${P1(5 + .5 * pn(n))}% bigger and stronger with every monster he hits, up to 10 times.`],
    ['Pinball', n => `He bounces off walls and off every monster he hits. Each bounce makes his next hit ${100 + 10 * pn(n)}% stronger.`],
    ['Hot Wheels', n => `He leaves a trail of the fluid that is in him. It stays 3s and does ${dm(40 + 8 * pn(n), 'sum/s')}. Empty, it is hot oil.`]],
  umbr: [
    ['Pop Open', n => `It opens with a blast that throws monsters away, and closes with a second one. Each does ${dm(200 + 40 * pn(n), 'sum')}.`],
    ['Tea Time', n => `Under it, you and Big Tom heal ${P1(4 + .4 * pn(n))}% of your life every second.`],
    ['Lightning Rod', n => `Every attack it blocks charges it. At the end lightning strikes once, and once more for each charge, up to 8 times. Each does ${dm(150 + 30 * pn(n), 'sum:light')}.`]],
  // ---- Hivekeeper ----
  swarm: [
    ['Poison Cloud', n => `The swarm leaves a poison cloud for 4s. It does ${dm(100 + 20 * pn(n), 'sum/s')}.`],
    ['Relentless', n => `Every wasp flies on to 2 more monsters and does ${60 + 6 * pn(n)}% of the damage to them.`],
    ['Last Sting', n => `The wasps explode when they hit and are gone. They do ${150 + 30 * pn(n)}% more damage, and the explosions also hit the monsters next to them.`]],
  wshell: [
    ['Honey Armor', n => `While you have the shield, monsters that hit you are slowed by 40% and take ${dm(100 + 20 * pn(n), 'sum')}.`],
    ['Burst Comb', n => `When the shield breaks or ends, it explodes for ${dm(60 + 12 * pn(n), 'sum')} for every wasp in it.`],
    ['Royal Jelly', n => `Every wasp it uses also heals you for ${P1(3 + .6 * pn(n))}% of your max life.`]],
  hnest: [
    ['Ripening', n => `The poison gets ${30 + 5 * pn(n)}% stronger every second.`],
    ['Big Family', n => `The curse jumps to ${4 + Math.floor(n / 2)} monsters and lasts ${P1(1 + .5 * pn(n))}s longer.`],
    ['Honey Trap', n => `The monster takes ${50 + 6 * pn(n)}% more Poison damage from everything, and your wasps attack it first.`]],
  hqueen: [
    ['Two Queens', n => `Two Queens come. Each one does ${60 + 5 * pn(n)}% of the damage.`],
    ['Royal Guard', n => `While the Queen is here, your wasps do ${50 + 10 * pn(n)}% more damage and sting 30% faster.`],
    ['Long Live the Queen', n => `Each kill keeps her here ${P1(.5 + .1 * pn(n))}s longer, up to 15s more.`]],
  // ---- Lamplighter ----
  snuff: [
    ['Walking Shadow', n => `The darkness follows you, but it is ${35 - 5 * pn(n)}% smaller.`],
    ['Black Hole', n => `Slowly pulls every monster inside into the middle${pn(n) ? `, ${15 * pn(n)}% faster` : ''}. Bosses are pulled much less.`],
    ['Fear of the Dark', n => `Monsters inside attack each other. Each hit does ${dm(80 + 15 * pn(n), 'sp')}. Bosses keep their heads.`]],
  wick: [
    ['Chain Wick', n => `If you kill something you can dash again right away, up to 3 more times.${pn(n) ? ` ${12 * pn(n)}% more damage.` : ''}`],
    ['Shadow Double', n => `Leaves a copy of you where you started. Monsters within 9m attack it for ${P1(3 + .4 * pn(n))}s.`],
    ['Long Wick', n => `The dash is ${pn(n) ? `${P1(2 + .1 * pn(n))} times` : 'twice'} as long and goes through walls and ruins.`]],
  flashp: [
    ['Blinding Flash', n => `When you appear, every monster within 4m is stunned for ${P1(1.5 + .15 * pn(n))}s. Not bosses.`],
    ['Death List', n => `If you kill something within ${P1(3 + .4 * pn(n))}s, you can use it again right away.`],
    ['Lantern Bomb', n => `Leaves a lantern where you were. It explodes 1s later for ${dm(250 + 40 * pn(n), 'sp')}.`]],
  blkout: [
    ['Shadow Army', n => `3 shadows of you fight next to you. Each stab does ${dm(25 + 5 * pn(n), 'dark')}.`],
    ['Lights On', n => `When it ends, a huge golden flash burns every monster on the map for ${dm(550 + 80 * pn(n), 'sp')}.`],
    ['Harvest', n => `Each kill gives you ${5 + pn(n)}% more damage until it ends, up to ${100 + 20 * pn(n)}%.`]],
};

// 48500 is 48.5K
export const short = n => { const f = (v, u) => v.toFixed(v < 100 ? 1 : 0).replace('.0', '') + u; return n >= 1e9 ? f(n / 1e9, 'B') : n >= 1e6 ? f(n / 1e6, 'M') : n >= 1e4 ? f(n / 1e3, 'K') : String(n); };

// big numbers in windows all look the same: 3,028. Years and room codes stay as they are
export const nice = (root, skip = '.clog, .rcd, input, select') => { if (!root || root.nodeType !== 1) return; /* no screen: the online server */ const w = document.createTreeWalker(root, 4), L = []; while (w.nextNode()) L.push(w.currentNode); for (const n of L) if (/\d{4}/.test(n.data) && !(n.parentElement && n.parentElement.closest(skip))) n.data = n.data.replace(/(?<![\d.,])\d{4,}(?![\d])/g, v => (+v).toLocaleString('en-US')); };
