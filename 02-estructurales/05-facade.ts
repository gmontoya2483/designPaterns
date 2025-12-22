/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */

import { COLORS } from '../helpers/colors.ts';

class Projector {
  turnOn() {
    console.log('Proyector encendido');
  }

  turnOff() {
    console.log('Proyector Apagado');
  }
}

class SoundSystem {
  on() {
    console.log('Sistema de sonido encendido');
  }

  off() {
    console.log('Sistema de sonido apagado');
  }
}

class VideoPlayer {
  on() {
    console.log('Video playerencendido');
  }

  play(movie: string) {
    console.log(`Reproduciendo %c${movie}`, COLORS.blue);
  }

  stop() {
    console.log('Pelicula detenida');
  }

  off() {
    console.log('Video player Apagado');
  }
}

class PopCornMaker {
  poppingPopcorn() {
    console.log('Haciendo Palomitas');
  }

  turnOffPoppingPopcorn() {
    console.log('deteniendo las Palomitas');
  }
}

interface HomeTheaterfacadeOption {
  projector: Projector;
  soundSystem: SoundSystem;
  videoPlayer: VideoPlayer;
  popcornMaker: PopCornMaker;
}

class HomeTheaterfacade {
  private projector: Projector;
  private soundSystem: SoundSystem;
  private videoPlayer: VideoPlayer;
  private popcornMaker: PopCornMaker;

  constructor({
    projector,
    soundSystem,
    videoPlayer,
    popcornMaker,
  }: HomeTheaterfacadeOption) {
    this.projector = projector;
    this.soundSystem = soundSystem;
    this.videoPlayer = videoPlayer;
    this.popcornMaker = popcornMaker;
  }

  watchMovie(movie: string) {
    console.log('%cPreparando para ver la pelicula...', COLORS.yellow);
    this.popcornMaker.poppingPopcorn();
    this.projector.turnOn();
    this.soundSystem.on();
    this.videoPlayer.on();
    this.videoPlayer.play(movie);
    console.log('%cDisfruta la pelicula!', COLORS.green);
  }

  endMovie() {
    console.log('%cApagando el cine en casa...', COLORS.yellow);
    this.popcornMaker.turnOffPoppingPopcorn();
    this.projector.turnOff();
    this.soundSystem.off();
    this.videoPlayer.stop();
    this.videoPlayer.off();
    console.log('%cCine en casa apagado!', COLORS.green);
  }
}

function main() {
  const homeTheater = new HomeTheaterfacade({
    projector: new Projector(),
    soundSystem: new SoundSystem(),
    videoPlayer: new VideoPlayer(),
    popcornMaker: new PopCornMaker(),
  });

  homeTheater.watchMovie('Inception');
  console.log('\n');
  homeTheater.endMovie();
}

main();
