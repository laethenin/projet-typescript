class Commande {
    article: string;
    nombre: number;
    prixUnitaire: number;

    constructor(article: string, nombre: number, prixUnitaire: number) {
        this.article = article;
        this.nombre = nombre;
        this.prixUnitaire = prixUnitaire;
    }

    calculerTotal(): number {
        return this.nombre * this.prixUnitaire;
    }
}

let commande1 = new Commande("Clavier", 2, 49.99);
let commande2 = new Commande("Souris", 3, 19.99);

console.log("Commande 1 :");
console.log(`Article : ${commande1.article}`);
console.log(`Total : ${commande1.calculerTotal()} €`);

console.log("\nCommande 2 :");
console.log(`Article : ${commande2.article}`);
console.log(`Total : ${commande2.calculerTotal()} €`);