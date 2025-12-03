/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 *
 */

import { COLORS } from '../helpers/colors.ts';

interface Hamburger {
  prepare(): void;
}

class ChickenBurger implements Hamburger {
  prepare(): void {
    console.log('Preparing %cChicken Burger', COLORS.yellow);
  }
}

class BeefBurger implements Hamburger {
  prepare(): void {
    console.log('Preparing %cBeef Burger', COLORS.brown);
  }
}

class BeanBurger implements Hamburger {
  prepare(): void {
    console.log('Preparing %cBean Burger', COLORS.green);
  }
}

abstract class Restaurant {
  protected abstract createBurger(): Hamburger;

  orderBurger(): void {
    const hamburger = this.createBurger();
    hamburger.prepare();
  }
}

class ChickenRestaurant extends Restaurant {
  override createBurger(): Hamburger {
    return new ChickenBurger();
  }
}

class BeefRestaurant extends Restaurant {
  override createBurger(): Hamburger {
    return new BeefBurger();
  }
}

class BeanRestaurant extends Restaurant {
  override createBurger(): Hamburger {
    return new BeanBurger();
  }
}

function main() {
  let restaurant: Restaurant;

  const burgerType = prompt(
    'Which burger would you like? (chicken/beef/bean)'
  )?.toLowerCase();

  switch (burgerType) {
    case 'chicken':
      restaurant = new ChickenRestaurant();
      break;
    case 'beef':
      restaurant = new BeefRestaurant();
      break;
    case 'bean':
      restaurant = new BeanRestaurant();
      break;
    default:
      console.log('%cInvalid choice, defaulting to Beef Burger', COLORS.red);
      restaurant = new BeefRestaurant();
  }

  restaurant.orderBurger();
}

main();
