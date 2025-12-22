/**
 * ! Patrón Bridge
 * Este patrón nos permite desacoplar una abstracción de su implementación,
 * de tal forma que ambas puedan variar independientemente.
 *
 * * Es útil cuando se tienen múltiples implementaciones de una abstracción
 * * Se puede utilizar para separar la lógica de negocio de la lógica de presentación
 * * Se puede utilizar para separar la lógica de la interfaz de usuario también.
 *
 * https://refactoring.guru/es/design-patterns/bridge
 */

import { COLORS } from '../helpers/colors.ts';

interface Ability {
  user(): void;
}

class SwordAttack implements Ability {
  user(): void {
    console.log('Ataca con una %cespada ferozmente', COLORS.blue);
  }
}

class MagicSpell implements Ability {
  user(): void {
    console.log('Lanza un hechizo %cmagico poderoso', COLORS.violet);
  }
}

class AxedAttack implements Ability {
  user(): void {
    console.log('Ataca con un %chacha ferozmente', COLORS.red);
  }
}

abstract class Character {
  protected ability: Ability;

  constructor(ability: Ability) {
    this.ability = ability;
  }

  setAbility(ability: Ability): void {
    this.ability = ability;
  }

  abstract performAbility(): void;
}

class Warrior extends Character {
  override performAbility(): void {
    console.log('\nEl guerrero esta listo para luchas');
    this.ability.user();
  }
}

class Mage extends Character {
  override performAbility(): void {
    console.log('\nEl mago prepara su magia');
    this.ability.user();
  }
}

function main() {
  const warrior = new Warrior(new SwordAttack());
  const mago = new Mage(new MagicSpell());

  warrior.performAbility();
  mago.performAbility();

  warrior.setAbility(new AxedAttack());
  warrior.performAbility();
}

main();
