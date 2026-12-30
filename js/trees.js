// The passive trees. [name, levels, column 0-2, row 1-5, needs one of [index], text with {a} = per level or {a,b,c} = each level, picture]
export const TREES = {
survival: { n: 'Survival', c: '#6fd48f', d: 'Stay alive', p: [
 ['Thick Blood', 5, .5, 1, [], '+{3}% max life.', 'heart'],
 ['Steady Pulse', 5, 1.5, 1, [], 'Heals {0.1}% of your max life every second.', 'pulse'],
 ['Iron Skin', 5, 0, 2, [0], '+{6}% armor.', 'shield'],
 ['Fleet Feet', 5, 1, 2, [0, 1], '+{3}% movement speed.', 'boot'],
 ['Field Dressing', 5, 2, 2, [1], 'Heals {10}% of your max life after each wave.', 'cross'],
 ['Leech', 5, .5, 3, [2, 3], 'Every basic attack hit heals {0.1}% of your max life.', 'fang'],
 ['Blood Harvest', 5, 1.5, 3, [3, 4], 'Every kill heals {0.3}% of your max life.', 'skull'],
 ['Life Drain', 3, .5, 4, [5], '{1}% of the damage your spells do comes back as life. At most {1}% of your max life every second.', 'drain'],
 ['Quick Mind', 3, 1.5, 4, [6], 'Your spells come back {5}% faster.', 'clock'],
 ['Second Life', 3, 1, 5, [7, 8], 'Once per wave, when you would die, you stand up again with {25,40,60}% of your life.', 'angel']] },
commander: { n: 'Commander', c: '#b99bff', d: 'Your summons and mercenaries', p: [
 ['Strong Spirits', 5, 0, 1, [], 'Summons have +{8}% max life.', 'ghostH'],
 ['Drill Sergeant', 5, 2, 1, [], 'Mercenaries have +{10}% max life.', 'helmH'],
 ['Sharp Claws', 5, 0, 2, [0], 'Summons do +{8}% damage.', 'ghostS'],
 ['Foreman', 5, 1, 2, [0, 1], 'Mercenaries gather +{12}% more.', 'helmP'],
 ['Marksmen', 5, 2, 2, [1], 'Mercenaries do +{10}% damage.', 'helmS'],
 ['Restless', 5, 0, 3, [2], 'Summons move {5}% faster.', 'ghostR'],
 ['Forced March', 5, 2, 3, [4], 'Mercenaries move {5}% faster.', 'helmR'],
 ['Frenzy', 3, .5, 4, [5, 3], 'Summons attack {10}% faster.', 'ghostF'],
 ['Rapid Fire', 3, 1.5, 4, [6, 3], 'Mercenaries attack {10}% faster.', 'helmF'],
 ['Never Alone', 3, 1, 5, [7, 8], 'A knocked-out mercenary gets up by itself after {25,15,8} seconds, and does double damage for 5 seconds.', 'flag']] },
prospector: { n: 'Prospector', c: '#e0c050', d: 'Resources and loot', p: [
 ['Lumberjack', 5, 0, 1, [], '+{12}% wood and Eradium Logs.', 'log'],
 ['Stonecrusher', 5, 1, 1, [], '+{12}% stone and Mythic Stones.', 'rock'],
 ['Scrapper', 5, 2, 1, [], '+{12}% iron and Divine Ingots.', 'ingot'],
 ['Treasure Map', 1, .5, 2, [0, 1], 'Shows every strongbox on the map.', 'map'],
 ['Master Gatherer', 5, 1.5, 2, [1, 2], '+{10}% of everything you gather.', 'pick'],
 ['Hidden Stashes', 3, .5, 3, [3], '+{1} strongbox in every wave.', 'chest'],
 ['Magpie', 5, 1.5, 3, [4], '+{5}% item drops.', 'bag'],
 ['Core Hunter', 3, .5, 4, [5], 'Items are Cores more often: +{4}% chance.', 'core'],
 ['Trinket Hunter', 3, 1.5, 4, [6], '+{8}% chance of one more trinket when a monster drops an item.', 'gem'],
 ['Golden Touch', 5, 1, 5, [7, 8], '+{10}% chance of rarer loot.', 'star']] },
jack: { n: 'Gunmaster', c: '#ff9d4a', cls: 'Powderjack', d: 'Shotgun legs and flying', p: [
 ['Black Powder', 5, .5, 1, [], '+{4}% damage with everything.', 'keg'],
 ['Fast Hands', 5, 1.5, 1, [], 'You reload {8}% faster.', 'reload'],
 ['Sharp Eye', 5, 0, 2, [0], '+{2}% critical chance.', 'eye'],
 ['Long Flight', 5, 1, 2, [0, 1], 'Every meter you fly gives your next shot {2}% more damage.', 'wing'],
 ['Quick Kick', 5, 2, 2, [1], '+{5}% attack speed.', 'kick'],
 ['Hollow Point', 5, .5, 3, [2, 3], '+{15}% critical damage.', 'bullet'],
 ['Longer Tubes', 2, 1.5, 3, [3, 4], '+{1} shot before you reload.', 'shells'],
 ['Ricochet', 3, .5, 4, [5], 'Leg Shot bullets bounce to one more monster and do {30,45,60}% of their damage.', 'bounce'],
 ['Reload in the Air', 3, 1.5, 4, [6], 'When you land after flying 5 meters or more, {1} shots are loaded at once.', 'airload'],
 ['Last Shell', 3, 1, 5, [7, 8], 'The last shot before you reload does {60,100,150}% more damage and reaches 35% farther.', 'last']] },
bell: { n: 'Songmaster', c: '#5fd6cf', cls: 'Bellringer', d: 'Bell marks and shields', p: [
 ['Resonance', 5, .5, 1, [], '+{4}% damage with everything.', 'wave'],
 ['Long Echo', 5, 1.5, 1, [], 'Bell marks last {0.6}s longer.', 'echo'],
 ['Quick Ringer', 5, 0, 2, [0], '+{5}% attack speed.', 'bellF'],
 ['Wide Swing', 5, 1, 2, [0, 1], 'Your bell reaches {5}% farther and wider.', 'swing'],
 ['Heavy Bell', 5, 2, 2, [1], 'Marks slow monsters {4}% more.', 'bell'],
 ['Crescendo', 5, .5, 3, [2, 3], 'Every spell you cast gives you {2}% more damage for 6s. Stacks 5 times.', 'cresc'],
 ['Loud and Proud', 5, 1.5, 3, [3, 4], 'Your shields are {8}% bigger.', 'shieldN'],
 ['Perfect Rhythm', 3, .5, 4, [5], 'When a marked monster dies, you get {0.3}s more back on a spell.', 'metro'],
 ['Echo Chamber', 3, 1.5, 4, [6], 'When a marked monster dies, its mark jumps to {1} monsters close to it.', 'jump'],
 ['Encore', 3, 1, 5, [7, 8], 'Your spells have a {8,14,20}% chance to be ready again at once.', 'encore']] },
boiler: { n: 'Steamlord', c: '#ff6f45', cls: 'Boilerheart', d: 'Heat, fire and iron', p: [
 ['White Fire', 5, .5, 1, [], '+{4}% damage with everything.', 'flame'],
 ['Hungry Furnace', 5, 1.5, 1, [], 'You gain {8}% more Heat.', 'furnace'],
 ['Heavy Arm', 5, 0, 2, [0], '+{8}% wrench damage and {3}% more reach.', 'wrench'],
 ['Hot Blood', 5, 1, 2, [0, 1], 'Heat gives you damage: +{4}% when it is full.', 'thermo'],
 ['Thick Iron', 5, 2, 2, [1], 'Full Heat blocks {2}% more damage.', 'plate'],
 ['Iron Rhythm', 5, .5, 3, [2, 3], '+{5}% attack speed.', 'piston'],
 ['Tight Valves', 5, 1.5, 3, [3, 4], 'Your spells cost {4}% less Heat.', 'valve'],
 ['Scorched Earth', 3, .5, 4, [5], 'Your Fire spells leave burning ground for {1,2,3} seconds.', 'ground'],
 ['Pressure Burst', 3, 1.5, 4, [6], 'At full Heat, your next wrench hit explodes for {100,150,200}% spell damage. Once every 5s.', 'burst'],
 ['Overpressure', 3, 1, 5, [7, 8], 'When your Heat gets full, your spells cost no Heat for {2,3,4} seconds. Once every 20s.', 'gauge']] },
illus: { n: 'Dreamer', c: '#b88cff', cls: 'The Illusionist', d: 'Fear, tricks and the Nightmare', p: [
 ['Dark Words', 5, .5, 1, [], '+{4}% damage with everything.', 'skull'],
 ['Long Fear', 5, 1.5, 1, [], 'Fear lasts {4}% longer.', 'clock'],
 ['Quick Tongue', 5, 0, 2, [0], '+{5}% attack speed.', 'bladeF'],
 ['Easy Prey', 5, 1, 2, [0, 1], 'Scared monsters take {4}% more damage.', 'fang'],
 ['Thick Rags', 5, 2, 2, [1], '+{4}% max life.', 'heart'],
 ['Big Shadow', 5, .5, 3, [2, 3], 'Your spells are {4}% bigger.', 'swing'],
 ['Light Feet', 5, 1.5, 3, [3, 4], '+{2}% move speed.', 'boot'],
 ['Second Look', 3, .5, 4, [5], 'Never There hides you for {0.3}s longer, and its copy stays as long.', 'star'],
 ['Everybody Runs', 3, 1.5, 4, [6], 'When a scared monster dies, there is a {20,35,50}% chance that the closest one gets scared.', 'jump'],
 ['Behind You', 3, 1, 5, [7, 8], 'Once per wave, when your life falls under 30%, Boo casts itself and nothing can hurt you for {1,1.5,2}s.', 'ghostH']] },
scrap: { n: 'Machinist', c: '#ffa04a', cls: 'Scrapfather', d: 'Big Tom, his fluids and his weapons', p: [
 ['Loaded Springs', 5, .5, 1, [], '+{4}% damage with everything.', 'coil'],
 ['Thick Steel', 5, 1.5, 1, [], 'Big Tom has +{6}% max life.', 'plate'],
 ['Fast Arms', 5, 0, 2, [0], 'You and Big Tom attack {5}% faster.', 'piston'],
 ['Good Oil', 5, 1, 2, [0, 1], 'Big Tom moves {5}% faster.', 'oil'],
 ['Repair Kit', 5, 2, 2, [1], 'Big Tom repairs {0.4}% of his life every second.', 'wrench'],
 ['Worse Pipes', 5, .5, 3, [2, 3], 'All element effects happen more often: +{1}% chance.', 'valve'],
 ['Hungry Machine', 5, 1.5, 3, [3, 4], 'Big Tom can grow {5}% more in a wave.', 'burst'],
 ['Long Arms', 3, .5, 4, [5], 'Big Tom\u2019s attacks reach {6}% farther and wider.', 'swing'],
 ['Emergency Spring', 3, 1.5, 4, [6], 'Once per wave, when Big Tom would break, he stands up again with {30,50,70}% of his life.', 'angel'],
 ['Overload', 3, 1, 5, [7, 8], 'Every eighth hit of Big Tom explodes for {200,300,400}% spell damage.', 'gauge']] },
hive: { n: 'Beekeeper', c: '#b7d84a', cls: 'Hivekeeper', d: 'Wasps, wax and poison', p: [
 ['Strong Venom', 5, .5, 1, [], '+{4}% damage with everything.', 'drop'],
 ['Warm Eggs', 5, 1.5, 1, [], 'New wasps come {8}% faster.', 'echo'],
 ['Quick Trigger', 5, 0, 2, [0], '+{5}% attack speed.', 'bladeF'],
 ['Fast Wings', 5, 1, 2, [0, 1], 'Your wasps fly {5}% faster and sting {3}% faster.', 'wing'],
 ['Big Hive', 5, 2, 2, [1], 'You can have {1} more wasps.', 'comb'],
 ['Sharp Stings', 5, .5, 3, [2, 3], 'Your wasps do {5}% more damage.', 'wasp'],
 ['Thick Wax', 5, 1.5, 3, [3, 4], 'Your shields are {8}% bigger.', 'shield'],
 ['Rotten Blood', 3, .5, 4, [5], 'Toxicity does {15}% more damage.', 'drain'],
 ['Twins', 3, 1.5, 4, [6], 'When a poisoned monster dies, there is a {20,35,50}% chance that two wasps come out.', 'jump'],
 ['Full House', 3, 1, 5, [7, 8], 'While you have all your wasps, they do {20,35,50}% more damage.', 'crown']] },
lamp: { n: 'Assassin', c: '#ffcf5c', cls: 'Lamplighter', d: 'Oil, shadow and one clean stab', p: [
 ['Sharp Edge', 5, .5, 1, [], '+{4}% damage with everything.', 'blade'],
 ['Slow Burn', 5, 1.5, 1, [], 'Your oil lasts {8}% longer.', 'oil'],
 ['Quick Wrist', 5, 0, 2, [0], '+{5}% attack speed.', 'bladeF'],
 ['Pure Oil', 5, 1, 2, [0, 1], '+{3}% critical chance when your oil is full.', 'drop'],
 ['Soft Steps', 5, 2, 2, [1], 'You move {5}% faster while you are hidden.', 'boot'],
 ['Cruel Cut', 5, .5, 3, [2, 3], '+{15}% critical damage.', 'cut'],
 ['Long Shadow', 5, 1.5, 3, [3, 4], 'A kill in the dark hides you {0.2}s longer.', 'moon'],
 ['Mercy', 3, .5, 4, [5], 'Monsters under {10,15,20}% life take double damage from you. Bosses take 25% more.', 'skullX'],
 ['Never There', 3, 1.5, 4, [6], 'When a hit would reveal you, you have a {15,25,35}% chance to stay hidden.', 'mask'],
 ['First Blood', 3, 1, 5, [7, 8], 'Your first Thrust from the dark is always a critical hit and does {30,50,75}% more damage.', 'eyeB']] } };
export const NEED = 3, CAP = 25;
// what does nothing in Adventure (no waves, no mercenaries, no strongboxes there)
export const WAVES_ONLY = { survival: [4], commander: [1, 3, 4, 6, 8, 9], prospector: [3, 5] };
export const ORDER = cls => [...(TREES[cls] ? [cls] : []), 'survival', 'commander', 'prospector'];
export const SPELL_LVL = 40; // one spell point for every level up to here
export const GLYPH = (() => {
// one engraved style: solid shape in the tree color, dark cuts, light edge. S = solid, L = line, C = cut
const S = d => `<path class="s" d="${d}"/>`, L = (d, w = 2.6) => `<path class="l" stroke-width="${w}" d="${d}"/>`, C = (d, w = 2.4) => `<path class="k" stroke-width="${w}" d="${d}"/>`, F = d => `<path class="f" d="${d}"/>`, O = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const ghost = 'M7 33V17a11 11 0 0 1 22 0v16l-4-4-3.500 4-3.500-4-3.500 4-3.500-4z', gEyes = F(O(14, 17, 2.2) + O(22, 17, 2.2)), helm = 'M6 26a13 13 0 0 1 26 0v3H6z', brim = L('M3 30h32', 3), helmX = S(helm) + C('M19 13v13') + brim;
const plus = L('M32 4v10M27 9h10', 3), fast = L('M27 5l5 5-5 5M33 5l5 5-5 5', 2.4), sword = L('M26 15L37 4M26 9l6 6', 2.8), many = L('M27 4h10M29 9h8M31 14h6', 2.4);
const boot = 'M12 5h11v15l10 5c3 1.500 3 4 3 7H8c0-9 4-12 4-17z', skull = 'M20 5c-9 0-14 6-14 13 0 5 2 8 5 10v6h18v-6c3-2 5-5 5-10 0-7-5-13-14-13z', sEye = F(O(14, 19, 3.6) + O(26, 19, 3.6)) + C('M17 34v-4M23 34v-4'), drop = 'M20 4c7 10 11 14 11 20a11 11 0 0 1-22 0c0-6 4-10 11-20z', bell = 'M20 5c-7 0-8 6-9 13-.5 5-2 7-4 10h26c-2-3-3.500-5-4-10-1-7-2-13-9-13z', bellB = F(O(20, 31.5, 3.2)) + S(O(20, 32, 3)), shield = 'M20 4l14 5v10c0 9-6 14-14 18C12 33 6 28 6 19V9z', shell = (x, y) => `M${x} ${y}h7v14h-7z`, blade = 'M5 36l4-10L31 5l5-1-1 5-21 22z', bullet = 'M14 34V16c0-6 3-10 6-12 3 2 6 6 6 12v18z', clock = L(O(20, 21, 13), 3.4) + L('M20 13v8l6 4', 3) + L('M16 4h8', 3), flame = 'M20 3c2 8 11 11 11 21a11 11 0 0 1-22 0c0-6 4-8 5-13 3 2 4 5 4 7 2-4 3-9 2-15z', star = 'M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500l2.500-12-9-8L15 14z';
return {
 coil: L('M8 34h24M10 28l20-5M10 22l20-5M10 16l20-5M12 6h16', 3.6), comb: S('M20 2l8 4.600v9.200L20 20.400l-8-4.600V6.600zM10.500 20l8 4.600v9.200L10.500 38.400l-8-4.600v-9.200zM29.500 20l8 4.600v9.200L29.500 38.400l-8-4.600v-9.200z') + F(O(20, 11.200, 3.600) + O(10.500, 29.200, 3.600)), wasp: S('M27 14a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM22 15c-8-2-15 3-19 14 9 0 17-1 20-7z') + C('M13 18l3 9M8 22l3 7') + L('M22 14C20 4 12 3 10 6c-1 4 6 8 12 8M31 14l4-5M33 17l5-2', 2.2), crown: S('M4 12l8 7 8-13 8 13 8-7-4 20H8z') + S('M8 34h24v3H8z') + F(O(20, 25, 2.600)),
 hand: S('M11 37V24L6 17c-1-3 2-4 4-2l4 4L12 7c0-3 4-3 4 0l3 9V4c0-3 4-3 4 0v12l4-8c1-3 5-2 4 1l-3 11 4-3c3-1 4 2 2 4l-7 9v7z') + C('M15 27c4-2 8-2 11 1'), scythe: L('M9 37L25 5', 3.4) + S('M22 3c10 0 16 6 16 18-5-6-11-9-19-10z') + C('M24 7c5 1 8 3 11 7'), sun: S(O(20, 20, 8)) + L('M20 2v6M20 32v6M2 20h6M32 20h6M7 7l4.500 4.500M28.500 28.500L33 33M33 7l-4.500 4.500M11.500 28.500L7 33', 3), sting: S(blade) + C('M12 29L31 9') + S('M31 22c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z'),
 heart: S('M20 35C6 25 4 18 4 13a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 5-2 12-16 22z') + C('M10 13c0-2 1-3 3-3'), pulse: S('M20 35C6 25 4 18 4 13a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 5-2 12-16 22z') + C('M5 20h8l3-6 5 12 3-6h11'),
 shield: S(shield) + C('M20 8v25M10 18h20'), boot: S(boot) + C('M12 13h11') + L('M2 14h6M1 20h7M2 26h4', 2.2), cross: S('M14 5h12v9h9v12h-9v9H14v-9H5V14h9z') + C('M20 12v16M12 20h16'), fang: S('M5 7c10-3 20-3 30 0-1 5-3 7-5 8l-4 14-4-13h-4l-4 13-4-14C8 14 6 12 5 7z') + F(O(12, 34, 2)) + S(O(28, 34, 2.4)),
 skull: S(skull) + sEye + plus.replace(/M32 4v10M27 9h10/, 'M34 28v9M29.500 32.500h9'), drain: S(drop) + C('M20 14v14M15 23l5 5 5-5'), clock, angel: S('M20 14c-3 0-5 2-5 5 0 6 3 10 5 16 2-6 5-10 5-16 0-3-2-5-5-5z') + S('M14 18C9 8 5 8 2 9c0 9 4 15 12 16zM26 18c5-10 9-10 12-9 0 9-4 15-12 16z') + L('M13 6a7 3 0 1 0 14 0a7 3 0 1 0-14 0', 2.2),
 ghostH: S(ghost) + gEyes + plus, ghostS: S(ghost) + gEyes + sword, ghostR: S(ghost) + gEyes + fast, ghostF: S(ghost) + gEyes + many, helmH: helmX + plus, helmS: helmX + sword, helmR: helmX + fast, helmF: helmX + many, helmP: helmX + L('M27 6c4-2 8-1 10 3M32 6l-5 10', 2.6), flag: L('M10 4v33', 3.4) + S('M12 6c8-4 14 4 23 0v15c-9 4-15-4-23 0z') + C('M19 13h8M23 9v8'),
 log: S('M4 14l22-7 8 9-22 9z') + S('M8 27l20-6 6 7-20 7z') + F(O(30, 13, 2.6)), rock: S('M4 30l5-15 10-8 12 5 6 13-5 8H9z') + C('M19 7l2 12-12 5M21 19l12 6'), ingot: S('M12 8h16l4 11H8z') + S('M5 22h13l3 11H2zM22 22h13l3 11H19z') + C('M15 12h10'), map: S('M4 8l11-3 10 4 11-3v26l-11 3-10-4-11 3z') + C('M15 5v26M25 9v26') + L('M28 14l5 5M33 14l-5 5', 2.6).replace('class="l"', 'class="k"'), pick: L('M9 35L27 13', 4) + S('M12 7c9-4 20 0 25 13-6-6-11-8-15-8-4-1-7-2-10-5z'), chest: S('M5 17c0-7 4-10 9-10h12c5 0 9 3 9 10v16H5z') + C('M5 19h30M20 16v8') + F(O(20, 22, 2.6)), bag: S('M15 11L11 4h18l-4 7c7 4 10 10 10 16 0 6-4 9-15 9S5 33 5 27c0-6 3-12 10-16z') + C('M14 12h12M20 18v12M16 21h6a3 3 0 0 1 0 5h-6'), core: S('M17 3h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v5l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-5l5-1 2-4-3-4 4-4 4 3 4-2z') + F(O(20, 21, 6.500)) + S(O(20, 21, 3)), gem: S('M11 6h18l8 10-17 20L3 16z') + C('M3 16h34M14 16l6 19 6-19-6-10z', 1.8), star: S(star) + C('M20 11v12l-7 5M20 23l8 5', 1.800),
 keg: S('M10 5h20c4 8 4 22 0 30H10C6 27 6 13 10 5z') + C('M8 13h24M8 27h24') + F('M20 15l2 4 4 .5-3 2.500 1 4-4-2-4 2 1-4-3-2.500 4-.5z'), reload: S(shell(9, 13)) + S(shell(18, 13)) + C('M9 22h7M18 22h7') + L('M31 10a15 15 0 1 1-10-6M31 3v8h-8', 2.8), eye: S('M2 20C9 8 31 8 38 20 31 32 9 32 2 20z') + F(O(20, 20, 7)) + S(O(20, 20, 3.2)), wing: S('M4 8c12 0 20 3 32 0-2 5-6 7-10 8 2 0 4 0 6-1-2 5-6 7-10 7 2 1 3 1 5 0-3 6-10 9-15 7C6 27 4 18 4 8z') + C('M9 12c2 8 6 12 11 14'), kick: S('M11 3h10v15l12 5c4 2 4 5 4 8H9c0-9 2-12 2-17z') + L('M3 33h34M2 10h5M1 16h6', 2.4), bullet: S(bullet) + C('M14 27h12') + F(O(20, 13, 2.4)), shells: S('M5 12h8v20H5zM16 12h8v20h-8zM27 12h8v20h-8z') + C('M5 26h8M16 26h8M27 26h8') + L('M5 7h30', 3), bounce: L('M3 8l13 22L27 12l9 14', 3) + S('M38 30l-9-1 6-7z') + S(O(4, 7, 3.5)), airload: S('M16 14h8v16h-8z') + C('M16 25h8') + S('M14 15C8 6 5 6 1 7c1 8 5 12 13 13zM26 15c6-9 9-9 13-8-1 8-5 12-13 13z') + L('M10 35h20', 3), last: S('M13 14h14v22H13z') + C('M13 29h14') + S('M20 1l3 6 6-2-2 6H13l-2-6 6 2z') + L('M4 14l5 3M36 14l-5 3M3 24h6M37 24h-6', 2.6),
 wave: S(O(20, 20, 4.500)) + L('M12 12a11 11 0 0 0 0 16M28 12a11 11 0 0 1 0 16M7 7a18 18 0 0 0 0 26M33 7a18 18 0 0 1 0 26', 3), echo: S(bell) + bellB + L('M4 10a14 14 0 0 0 0 14M36 10a14 14 0 0 1 0 14', 2.4), bellF: S(bell) + bellB + fast, swing: S('M27 5c-5-3-9 1-13 6-3 4-6 5-10 5l16 18c1-3 2-6 6-9 5-4 6-13 1-20z') + L('M30 31a22 22 0 0 0 7-16', 3), bell: S(bell) + bellB + C('M13 24h14'), cresc: S('M4 33h6v-7H4zM13 33h6V19h-6zM22 33h6V12h-6zM31 33h6V4h-6z'), shieldN: S(shield) + C('M17 27V13l9-2v13') + F(O(14.500, 27, 3) + O(23.500, 24, 3)), metro: S('M14 5h12l7 30H7z') + C('M20 29L29 9M10 29h20') + F(O(25.500, 17, 3)), jump: S(O(8, 29, 6)) + S(O(32, 29, 6)) + S(O(20, 9, 6)) + L('M11 21c1-4 2-5 4-7M29 21c-1-4-2-5-4-7', 2.8), encore: L('M33 14A14 14 0 1 0 34 24M34 5v10H24', 3.600) + S('M16 27V14l10-2v12') .replace('class="s"', 'class="l" stroke-width="2.6"') + S(O(14, 27, 3) + O(24, 24, 3)),
 flame: S(flame) + F('M20 20c1 4 5 6 5 10a5 5 0 0 1-10 0c0-4 4-6 5-10z'), furnace: S('M7 11h26v25H7zM12 4h6v7h-6zM23 6h5v5h-5z') + F('M12 31V22a8 8 0 0 1 16 0v9z') + S('M20 18c0 5 4 5 4 9a4 4 0 0 1-8 0c0-3 3-4 4-9z'), wrench: L('M10 33L25 16', 6) + S('M22 12c-1-5 3-9 9-9l-4 6 4 4 6-3c1 6-4 10-9 9z'), thermo: S('M16 5a4 4 0 0 1 8 0v18a8 8 0 1 1-8 0z') + F('M18.500 14h3v11a4.500 4.500 0 1 1-3 0z') + L('M29 8h6M29 14h4M29 20h6', 2.6), plate: S('M8 6l7 3h10l7-3 4 10-6 4v15H10V20l-6-4z') + C('M20 10v25M12 21h16'), piston: S('M9 4h22v12H9z') + L('M20 16v10', 5) + S('M6 26h28v9H6z') + C('M9 10h22'), valve: L(O(20, 20, 13), 4) + L('M20 7v26M7 20h26', 3) + S(O(20, 20, 5)), ground: S('M2 30h36v6H2z') + S('M10 28c-5-5-2-9 1-14 3 5 6 9 1 14zM20 28c-7-7-3-13 1-22 4 9 7 15 1 22zM30 28c-5-5-2-9 1-14 3 5 6 9 1 14z'), burst: S('M20 2l4 9 9-5-3 10 9 3-9 5 5 9-10-2-3 8-5-8-10 4 4-10-9-3 9-5-5-9 10 3z') + F(O(20, 20, 5)), gauge: L(O(20, 20, 16), 3.4) + S('M18 22L30 9l-7 16z') + S(O(20, 23, 4)) + L('M8 22h3M12 11l2 2M20 7v3', 2.4),
 blade: S(blade) + C('M12 29L31 9'), oil: S('M13 10h14v5l5 6v14H8V21l5-6zM15 3h10v5H15z') + F('M20 19c4 5 5 6 5 9a5 5 0 0 1-10 0c0-3 1-4 5-9z'), bladeF: S(blade) + C('M12 29L31 9') + L('M3 8h11M2 15h7', 2.6), drop: S(drop) + C('M14 24a6 6 0 0 0 6 6') + L('M33 5v8M29 9h8', 2.6), cut: L('M6 34C14 26 26 18 35 5', 5) + L('M5 20C11 17 18 12 22 5M19 35c5-3 11-8 15-16', 2.8), moon: S('M26 4a16 16 0 1 0 10 24A14 14 0 0 1 26 4z') + S('M31 8l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z'), skullX: S(skull) + sEye + C('M20 5v9l-3 3'), mask: S('M3 11c8 3 12 0 17 0s9 3 17 0c0 12-5 19-12 19-3 0-4-3-5-3s-2 3-5 3C8 30 3 23 3 11z') + F('M9 17c4-1 7 0 8 4-4 1-7 0-8-4zM31 17c-4-1-7 0-8 4 4 1 7 0 8-4z'), eyeB: S('M20 2l4 20-4 16-4-16z') + S('M9 18h22v4H9z') + L('M5 5l5 5M35 5l-5 5M4 33l6-4M36 33l-6-4', 2.6) };

})();
