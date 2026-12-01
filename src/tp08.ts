class CompteBancaire {
    private numero: string;
    private solde: number;

    constructor(numero: string, solde: number) {
        this.numero = numero;
        this.solde = solde;
    }

    getNumero(): string {
        return this.numero;
    }

    setNumero(numero: string) {
        this.numero = numero;
    }

    getSolde(): number {
        return this.solde;
    }

    setSolde(solde: number) {
        this.solde = solde;
    }
}

let compte = new CompteBancaire("FR12345", 1000);

console.log("Numéro :", compte.getNumero());
console.log("Solde :", compte.getSolde());

compte.setNumero("FR67890");
compte.setSolde(2500);

console.log("Numéro :", compte.getNumero());
console.log("Solde :", compte.getSolde());