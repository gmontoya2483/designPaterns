/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 *
 * https://refactoring.guru/es/design-patterns/singleton
 */

class DragonBalls {
  private static instance: DragonBalls;
  private ballsCollected: number;

  private constructor() {
    this.ballsCollected = 0;
  }

  public static getInstance(): DragonBalls {
    if (!DragonBalls.instance) {
      DragonBalls.instance = new DragonBalls();
      console.log('Las bolas de dragón han aparecido en el mundo.');
    }
    return DragonBalls.instance;
  }

  public collectBall(): void {
    if (this.ballsCollected < 7) {
      this.ballsCollected += 1;
      console.log(
        `Has recogido una bola de dragón. Total: ${this.ballsCollected}`
      );
      return;
    }

    console.log(`Has alcanzado el limite de ${this.ballsCollected} bolas`);
  }

  summonShenlong(): void {
    if (this.ballsCollected === 7) {
      console.log('Shenlong ha sido invocado, Pide tu deseo');
      this.ballsCollected = 0;
      return;
    }

    console.log(
      `Aun faltan ${7 - this.ballsCollected} bolas para invocar a Shenlong`
    );
  }

  public getBallsCollected(): number {
    return this.ballsCollected;
  }
}

function main() {
  const dragon1 = DragonBalls.getInstance();
  dragon1.summonShenlong();

  dragon1.collectBall();

  const dragon2 = DragonBalls.getInstance();
  dragon2.summonShenlong();

  const dragon3 = DragonBalls.getInstance();
  dragon3.collectBall();
  dragon2.collectBall();
  dragon1.summonShenlong();

  dragon1.collectBall();
  dragon2.collectBall();
  dragon3.collectBall();
  dragon3.summonShenlong();

  dragon2.collectBall();
  dragon3.collectBall();
  dragon1.summonShenlong();
}

main();
