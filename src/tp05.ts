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

const herault = new Departement("34", "Hérault");
const montpellier = new Ville("Montpellier", 307000, herault);

console.log(montpellier);