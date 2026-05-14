"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCharacter = createCharacter;
exports.performAttack = performAttack;
exports.isAlive = isAlive;
const abilities_1 = require("./abilities");
// returneaza un numar intreg aleator intre min si max inclusiv
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
// creeaza un personaj cu stats randomizate si o abilitate aleatorie
function createCharacter(name) {
    return {
        name,
        health: 100,
        attack: randomBetween(15, 20),
        defense: randomBetween(10, 15),
        ability: (0, abilities_1.randomAbility)(),
    };
}
// executa un atac si returneaza damage-ul final aplicat
function performAttack(attacker, defender) {
    const ctx = {
        attacker,
        defender,
        damage: attacker.attack,
    };
    // abilitatea atacatorului poate creste damage-ul
    if (attacker.ability.trigger === "onAttack") {
        attacker.ability.activate(ctx);
    }
    // defense-ul reduce damage-ul, minimul fiind 0
    ctx.damage = Math.max(0, ctx.damage - defender.defense);
    // abilitatea aparatorului poate reduce damage-ul
    if (defender.ability.trigger === "onDefend") {
        defender.ability.activate(ctx);
    }
    defender.health = Math.max(0, defender.health - ctx.damage);
    // abilitatea post-damage poate vindeca aparatorul
    if (defender.ability.trigger === "onDamageTaken") {
        defender.ability.activate(ctx);
    }
    return ctx.damage;
}
// verifica daca un personaj mai este in viata
function isAlive(character) {
    return character.health > 0;
}
