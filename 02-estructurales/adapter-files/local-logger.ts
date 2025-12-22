import { COLORS } from '../../helpers/colors.ts';
import { ILoggerAdapter } from './logger-adapter.ts';

// TODO: Implementar el LocalLogger Class

export class LocalLogger {
  constructor(private file: string) {}

  writeLog(msg: string): void {
    console.log(`[${this.file} Log] ${msg}`);
  }

  writeError(msg: string): void {
    console.log(`[${this.file} error] %c${msg}`, COLORS.red);
  }

  writeWarning(msg: string): void {
    console.log(`[${this.file} warning] %c${msg}`, COLORS.yellow);
  }
}
