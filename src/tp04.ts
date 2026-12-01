class Departement {
    code!: string;
    nom!: string;
}

class Ville {
    nom!: string;
    population!: number;
    departement!: Departement;
}

let dept = new Departement();
dept.code = "34";
dept.nom = "Hérault";

let ville = new Ville();
ville.nom = "Montpellier";
ville.population = 307000;
ville.departement = dept;

console.log(ville);