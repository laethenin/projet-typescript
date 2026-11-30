class Departement {
    constructor(
        private code: string,
        private nom: string
    ) {}

    afficher(): void {
        console.log(`${this.code} - ${this.nom.toUpperCase()}`);
    }

    modifierCode(nouveauCode: string): void {
        this.code = nouveauCode;
    }

    getCode(): string {
        return this.code;
    }

    modifierNom(nouveauNom: string): void {
        this.nom = nouveauNom;
    }

    getNom(): string {
        return this.nom;
    }
}

class Ville {
    constructor(
        public nom: string,
        public population: number,
        public departement: Departement
    ) {}
}

const herault = new Departement("34", "Hérault");

herault.afficher();

console.log("Code :", herault.getCode());
console.log("Nom :", herault.getNom());

herault.modifierCode("340");
herault.modifierNom("Hérault Modifié");

herault.afficher();

const montpellier = new Ville(
    "Montpellier",
    307000,
    herault
);

console.log(montpellier);