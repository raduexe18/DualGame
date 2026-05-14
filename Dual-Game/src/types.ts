// contextul unui atac, transmis abilitatilor ca sa poata modifica damage-ul
export interface AttackContext {
  attacker: Character;
  defender: Character;
  damage: number;
}

// o abilitate are un nume, un moment de declansare si o functie de activare
export interface Ability {
  name: string;
  trigger: "onAttack" | "onDefend" | "onDamageTaken";
  activate: (ctx: AttackContext) => void;
}

// structura unui personaj cu stats si abilitatea asignata
export interface Character {
  name: string;
  health: number;
  attack: number;
  defense: number;
  ability: Ability;
}
