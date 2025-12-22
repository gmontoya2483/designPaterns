/**
 * ! Patrón Composite
 * Es un patrón de diseño estructural que permite componer objetos
 * en estructuras de árbol para representar jerarquías.
 *
 * El patrón permite a los clientes tratar de manera uniforme a los objetos
 * individuales y a sus composiciones.
 *
 * * Es útil cuando necesitas tratar a los objetos individuales
 * * y a sus composiciones de manera uniforme, y la estructura
 * * de los objetos forma una jerarquía en árbol.
 *
 * https://refactoring.guru/es/design-patterns/composite
 *
 */

interface FileSystemComponent {
  showDetails(indent?: string): void;
}

class File implements FileSystemComponent {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  showDetails(indent?: string): void {
    console.log(`${indent}- Archivo: ${this.name}`);
  }
}

class Folder implements FileSystemComponent {
  private name: string;
  private contents: FileSystemComponent[] = [];

  constructor(name: string) {
    this.name = name;
  }
  showDetails(indent: string = ''): void {
    console.log(`${indent}+ Carpeta: ${this.name}`);
    this.contents.forEach((component) => {
      component.showDetails(indent + '  ');
    });
  }

  add(component: FileSystemComponent) {
    this.contents.push(component);
  }
}

function main() {
  const file1 = new File('bla_bla_01.txt');
  const file2 = new File('bla_bla_02.txt');
  const file3 = new File('bla_bla_03.txt');
  const file4 = new File('bla_bla_04.txt');

  const folder1 = new Folder('Carpeta 1');
  folder1.add(file1);
  folder1.add(file2);

  const folder2 = new Folder('Carpeta_2');
  folder2.add(file3);
  folder1.add(folder2);

  const folder3 = new Folder('Carpeta_3');
  folder3.add(file4);

  const rootFolder = new Folder('ROOT');
  rootFolder.add(folder1);
  rootFolder.add(file3);
  rootFolder.add(folder3);

  rootFolder.showDetails();
}

main();
