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

class CompteTaux extends CompteBancaire {
    private taux: number;

    constructor(numero: string, solde: number, taux: number) {
        super(numero, solde); // constructeur parent
        this.taux = taux;
    }

    getTaux(): number {
        return this.taux;
    }

    setTaux(taux: number) {
        this.taux = taux;
    }
}

let comptes: CompteBancaire[] = [
    new CompteBancaire("CB001", 1000),
    new CompteBancaire("CB002", 2500),
    new CompteTaux("CT001", 5000, 3),
    new CompteTaux("CT002", 8000, 2.5)
];

for (let compte of comptes) {
    console.log(
        `Numéro : ${compte.getNumero()} | Solde : ${compte.getSolde()} €`
    );

    if (compte instanceof CompteTaux) {
        console.log(`Taux : ${compte.getTaux()} %`);
    }

    console.log("------------------");
}