interface Forme {
    surface(): number;
    perimetre(): number;
}

class Cercle implements Forme {
    constructor(public rayon: number) {}

    surface(): number {
        return Math.PI * this.rayon * this.rayon;
    }

    perimetre(): number {
        return 2 * Math.PI * this.rayon;
    }
}

class Rectangle implements Forme {
    constructor(
        public longueur: number,
        public largeur: number
    ) {}

    surface(): number {
        return this.longueur * this.largeur;
    }

    perimetre(): number {
        return 2 * (this.longueur + this.largeur);
    }
}

class Carre extends Rectangle {
    constructor(public cote: number) {
        super(cote, cote);
    }
}

let formes: Forme[] = [
    new Cercle(5),
    new Carre(4),
    new Rectangle(8, 3)
];

formes.forEach((forme) => {
    let typeForme: string;

    if (forme instanceof Cercle) {
        typeForme = "Cercle";
    } else if (forme instanceof Carre) {
        typeForme = "Carré";
    } else if (forme instanceof Rectangle) {
        typeForme = "Rectangle";
    } else {
        typeForme = "Forme inconnue";
    }

    console.log(`\n${typeForme}`);
    console.log(`Surface : ${forme.surface().toFixed(2)}`);
    console.log(`Périmètre : ${forme.perimetre().toFixed(2)}`);
});