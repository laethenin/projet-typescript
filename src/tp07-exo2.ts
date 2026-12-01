class Facture {
    consommationKwh: number;
    coutKwh: number;

    constructor(consommationKwh: number, coutKwh: number) {
        this.consommationKwh = consommationKwh;
        this.coutKwh = coutKwh;
    }

    calculerMontant(): number {
        return this.consommationKwh * this.coutKwh;
    }
}

let facture1 = new Facture(1500, 0.20);
let facture2 = new Facture(700, 0.18);

console.log("Facture 1 :");
console.log(`Consommation : ${facture1.consommationKwh} kWh`);
console.log(`Montant : ${facture1.calculerMontant()} €`);

console.log("\nFacture 2 :");
console.log(`Consommation : ${facture2.consommationKwh} kWh`);
console.log(`Montant : ${facture2.calculerMontant()} €`);