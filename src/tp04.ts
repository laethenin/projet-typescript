class Departement {
    code!: string;
    nom!: string;
}

class Ville {
    nom!: string;
    population!: number;
    departement!: Departement;
}

const herault = new Departement();
herault.code = "34";
herault.nom = "Hérault";

const montpellier = new Ville();
montpellier.nom = "Montpellier";
montpellier.population = 307000;
montpellier.departement = herault;

console.log(montpellier);