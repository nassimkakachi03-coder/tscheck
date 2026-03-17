interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Voiture implements Véhicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// Créer une instance de la classe Voiture
const voiture = new Voiture("Toyota", "Corolla", 2020);

// Appeler la méthode start
voiture.start();
