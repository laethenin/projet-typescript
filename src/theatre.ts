class Theatre {
  nom: string;
  capaciteMax: number;
  totalClients: number;
  recetteTotale: number;

  constructor(nom: string, capaciteMax: number) {
    this.nom = nom;
    this.capaciteMax = capaciteMax;
    this.totalClients = 0;
    this.recetteTotale = 0;
  }

  inscrire(nbClients: number, prixPlace: number): void {
    if (this.totalClients + nbClients <= this.capaciteMax) {
      this.totalClients += nbClients;
      this.recetteTotale += nbClients * prixPlace;

      console.log(
        `${nbClients} clients inscrits. Total actuel : ${this.totalClients}`
      );
    } else {
      console.log("Erreur : capacité maximale atteinte.");
    }
  }
}

let theatre = new Theatre("Théâtre Municipal", 100);

theatre.inscrire(20, 15);
theatre.inscrire(30, 15);
theatre.inscrire(40, 15);
theatre.inscrire(20, 15); // Dépasse la capacité

console.log("\nTotal clients inscrits :", theatre.totalClients);
console.log("Recette totale :", theatre.recetteTotale, "€");