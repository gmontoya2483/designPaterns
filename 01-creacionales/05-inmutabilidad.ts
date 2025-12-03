/**
 * ! Inmutabilidad con copia
 * Aunque la inmutabilidad es una buena práctica, no siempre es posible.
 * En estos casos, se puede hacer una copia del objeto y modificar la copia.
 *
 *  * Es útil para mantener un historial de estados en aplicaciones interactivas.
 *
 */

import { COLORS } from '../helpers/colors.ts';

class CodeEditorState {
  readonly content: string;
  readonly cursorPosition: number;
  readonly unsavedChanges: boolean;

  constructor(
    content: string,
    cursorPosition: number,
    unsavedChanged: boolean
  ) {
    this.content = content;
    this.cursorPosition = cursorPosition;
    this.unsavedChanges = unsavedChanged;
  }

  copyWith({
    content,
    cursorPosition,
    unsavedChanges,
  }: Partial<CodeEditorState>): CodeEditorState {
    return new CodeEditorState(
      content ?? this.content,
      cursorPosition ?? this.cursorPosition,
      unsavedChanges ?? this.unsavedChanges
    );
  }

  displayState() {
    console.log('\n%cEstado del Editor', COLORS.green);
    console.log(`
        Contenido: ${this.content}
        Cursor Pos: ${this.cursorPosition}
        Unsaved changes: ${this.unsavedChanges}
         
    `);
  }
}

class CodeEditorHistory {
  private history: CodeEditorState[] = [];
  private currentIndex: number = -1;

  save(state: CodeEditorState): void {
    if (this.currentIndex < this.history.length - 1) {
      this.history = this.history.splice(0, this.currentIndex + 1);
    }

    this.history.push(state);
    this.currentIndex++;
  }

  undo(): CodeEditorState | null {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      return this.history[this.currentIndex];
    }
    return null;
  }

  redo(): CodeEditorState | null {
    if (this.currentIndex < this.history.length - 1) {
      this.currentIndex++;
      return this.history[this.currentIndex];
    }

    return null;
  }
}

function main() {
  const codeEditorHisotry = new CodeEditorHistory();
  let editorState = new CodeEditorState("console.log('Hola Mundo');", 2, false);

  codeEditorHisotry.save(editorState);

  console.log('%cEstado inicial', COLORS.blue);
  editorState.displayState();

  editorState = editorState.copyWith({
    content: "console.log('Hola Mundo'); \nconsole.log('Nueva linea')",
    cursorPosition: 3,
    unsavedChanges: true,
  });
  codeEditorHisotry.save(editorState);

  console.log('\n%cDespues del primer cambio', COLORS.pink);
  editorState.displayState();

  editorState = editorState.copyWith({
    cursorPosition: 4,
  });
  codeEditorHisotry.save(editorState);
  console.log('\n%cDespues de cambiar el cursor', COLORS.blue);
  editorState.displayState();

  console.log('\n%cDespues del undo', COLORS.blue);
  editorState = codeEditorHisotry.undo()!;
  editorState.displayState();

  console.log('\n%cDespues del redo', COLORS.blue);
  editorState = codeEditorHisotry.redo()!;
  editorState.displayState();
}

main();
