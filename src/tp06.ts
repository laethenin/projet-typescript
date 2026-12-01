class Departement {
    constructor(
        private code: string,
        private nom: string
    ) {}

    afficher(): void {
        console.log(`${this.code} - ${this.nom.toUpperCase()}`);
    }

    setCode(nouveauCode: string): void {
        this.code = nouveauCode;
    }

    getCode(): string {
        return this.code;
    }

    setNom(nouveauNom: string): void {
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

let dept = new Departement("34", "Hérault");

dept.afficher();

console.log("Code :", dept.getCode());
console.log("Nom :", dept.getNom());

dept.setCode("340");
dept.setNom("Hérault Modifié");

dept.afficher();

const montpellier = new Ville(
    "Montpellier",
    307000,
    dept
);

console.log(montpellier);