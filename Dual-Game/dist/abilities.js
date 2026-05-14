"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALL_ABILITIES = void 0;
exports.randomAbility = randomAbility;
const ACTIVATION_CHANCE = 0.25;
// returneaza true cu o probabilitate de 25%
function rolls() {
    return Math.random() < ACTIVATION_CHANCE;
}
// cele trei abilitati definite ca obiecte independente
const damageReduction = {
    name: "Damage Reduction",
    trigger: "onDefend",
    activate: (ctx) => {
        if (rolls()) {
            ctx.damage = Math.floor(ctx.damage / 2);
            console.log(`  ${ctx.defender.name} activates Damage Reduction! (half damage)`);
        }
    },
};
const powerStrike = {
    name: "Power Strike",
    trigger: "onAttack",
    activate: (ctx) => {
        if (rolls()) {
            ctx.damage = Math.floor(ctx.damage * 1.5);
            console.log(`  ${ctx.attacker.name} activates Power Strike! (1.5x damage)`);
        }
    },
};
const secondWind = {
    name: "Second Wind",
    trigger: "onDamageTaken",
    activate: (ctx) => {
        // se verifica dupa ce damage-ul a fost aplicat
        if (ctx.defender.health < 30 && rolls()) {
            ctx.defender.health += 5;
            console.log(`  ${ctx.defender.name} activates Second Wind! (+5 health)`);
        }
    },
};
// pentru a adauga o abilitate noua, se adauga un obiect in acest array
exports.ALL_ABILITIES = [
    damageReduction,
    powerStrike,
    secondWind,
];
// returneaza o abilitate aleatorie din lista
function randomAbility() {
    const index = Math.floor(Math.random() * exports.ALL_ABILITIES.length);
    return exports.ALL_ABILITIES[index];
}
