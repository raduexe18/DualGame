import { Character, AttackContext } from "./types";
import { randomAbility } from "./abilities";

// returneaza un numar intreg aleator intre min si max inclusiv
function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// creeaza un personaj cu stats randomizate si o abilitate aleatorie
export function createCharacter(name: string): Character {
  return {
    name,
    health: 100,
    attack: randomBetween(15, 20),
    defense: randomBetween(10, 15),
    ability: randomAbility(),
  };
}

// executa un atac si returneaza damage-ul final aplicat
export function performAttack(attacker: Character, defender: Character): number {
  const ctx: AttackContext = {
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
export function isAlive(character: Character): boolean {
  return character.health > 0;
}
