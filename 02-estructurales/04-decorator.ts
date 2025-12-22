/**
 * ! Patrón decorador
 * Es un patrón de diseño estructural que permite añadir
 * funcionalidades a objetos, colocando estos objetos dentro de
 * objetos encapsuladores especiales que contienen estas funcionalidades.
 *
 * No confundirlo con los decoradores de TypeScript que son anotaciones.
 *
 * * Es útil cuando necesitas añadir funcionalidades a objetos
 *  * de manera dinámica y flexible.
 *
 * https://refactoring.guru/es/design-patterns/decorator
 *
 */

import { COLORS } from '../helpers/colors.ts';

interface Notification {
  send(message: string): void;
}

class BasicNotification implements Notification {
  send(message: string): void {
    console.log(
      `%cEnviando notificación básica: %c${message}`,
      COLORS.blue,
      COLORS.white
    );
  }
}

// Clase decoradora
abstract class NotificationDecorator implements Notification {
  protected notificacion: Notification;

  constructor(notificacion: Notification) {
    this.notificacion = notificacion;
  }

  send(message: string): void {
    this.notificacion.send(message);
  }
}

// Crear diferentes decoradores
class EmailDecorator extends NotificationDecorator {
  private sendEmail(message: string) {
    console.log(
      `%cEnviando notificacion por correo electrónico: %c${message}`,
      COLORS.green,
      COLORS.white
    );
  }
  override send(message: string): void {
    super.send(message);
    this.sendEmail(message);
  }
}

class SMSDecorator extends NotificationDecorator {
  private sendSMS(message: string) {
    console.log(
      `%cEnviando notificacion por SMS: %c${message}`,
      COLORS.purple,
      COLORS.white
    );
  }
  override send(message: string): void {
    super.send(message);
    this.sendSMS(message);
  }
}

function main() {
  let notification: Notification = new BasicNotification();
  notification = new EmailDecorator(notification);
  notification = new SMSDecorator(notification);
  notification = new EmailDecorator(notification);

  notification.send('Alerta de sistema!');
}

main();
