import { Ability, AttackContext } from "./types";

const ACTIVATION_CHANCE = 0.25;

// returneaza true cu o probabilitate de 25%
function rolls(): boolean {
  return Math.random() < ACTIVATION_CHANCE;
}

// cele trei abilitati definite ca obiecte independente
const damageReduction: Ability = {
  name: "Damage Reduction",
  trigger: "onDefend",
  activate: (ctx: AttackContext) => {
    if (rolls()) {
      ctx.damage = Math.floor(ctx.damage / 2);
      console.log(`  ${ctx.defender.name} activates Damage Reduction! (half damage)`);
    }
  },
};

const powerStrike: Ability = {
  name: "Power Strike",
  trigger: "onAttack",
  activate: (ctx: AttackContext) => {
    if (rolls()) {
      ctx.damage = Math.floor(ctx.damage * 1.5);
      console.log(`  ${ctx.attacker.name} activates Power Strike! (1.5x damage)`);
    }
  },
};

const secondWind: Ability = {
  name: "Second Wind",
  trigger: "onDamageTaken",
  activate: (ctx: AttackContext) => {
    // se verifica dupa ce damage-ul a fost aplicat
    if (ctx.defender.health < 30 && rolls()) {
      ctx.defender.health += 5;
      console.log(`  ${ctx.defender.name} activates Second Wind! (+5 health)`);
    }
  },
};

// pentru a adauga o abilitate noua, se adauga un obiect in acest array
export const ALL_ABILITIES: Ability[] = [
  damageReduction,
  powerStrike,
  secondWind,
];

// returneaza o abilitate aleatorie din lista
export function randomAbility(): Ability {
  const index = Math.floor(Math.random() * ALL_ABILITIES.length);
  return ALL_ABILITIES[index];
}
