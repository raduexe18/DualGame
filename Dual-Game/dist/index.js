"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const combat_1 = require("./combat");
// afiseaza stats-urile initiale ale celor doua personaje
function printSetup(c1, c2) {
    console.log("DUEL GAME\n");
    console.log(`${c1.name}: attack=${c1.attack}, defense=${c1.defense}, ability="${c1.ability.name}"`);
    console.log(`${c2.name}: attack=${c2.attack}, defense=${c2.defense}, ability="${c2.ability.name}"`);
    console.log();
}
// afiseaza rezultatul unui atac
function printAttackResult(attacker, defender, damage) {
    console.log(`  ${attacker.name} attacks -> ${damage} damage`);
    console.log(`  ${defender.name} has ${defender.health} health remaining`);
}
// ruleaza duelul runda cu runda pana cand un personaj moare
function runDuel(c1, c2) {
    printSetup(c1, c2);
    // alegem aleator cine ataca primul
    let [first, second] = Math.random() < 0.5 ? [c1, c2] : [c2, c1];
    console.log(`${first.name} attacks first!\n`);
    let round = 1;
    while ((0, combat_1.isAlive)(c1) && (0, combat_1.isAlive)(c2)) {
        console.log(`Round ${round}:`);
        let damage = (0, combat_1.performAttack)(first, second);
        printAttackResult(first, second, damage);
        if (!(0, combat_1.isAlive)(second))
            break;
        console.log();
        damage = (0, combat_1.performAttack)(second, first);
        printAttackResult(second, first, damage);
        console.log();
        round++;
    }
    // returnam personajul cu health > 0
    return (0, combat_1.isAlive)(c1) ? c1 : c2;
}
const character1 = (0, combat_1.createCharacter)("Character 1");
const character2 = (0, combat_1.createCharacter)("Character 2");
const winner = runDuel(character1, character2);
console.log(`\n${winner.name} won!`);
