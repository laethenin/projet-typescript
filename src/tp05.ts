class Departement {
    constructor(
        public code: string,
        public nom: string
    ) {}
}

class Ville {
    constructor(
        public nom: string,
        public population: number,
        public departement: Departement
    ) {}
}

let dept = new Departement("34", "Hérault");
let ville = new Ville("Montpellier", 307000, dept);

console.log(ville);