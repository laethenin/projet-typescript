abstract class Forme {
    abstract getPerimetre(): number;
    abstract getSurface(): number;
}

class Rectangle extends Forme {
    constructor(
        public largeur: number,
        public longueur: number
    ) {
        super();
    }

    getSurface(): number {
        return this.largeur * this.longueur;
    }

    getPerimetre(): number {
        return 2 * (this.largeur + this.longueur);
    }
}

class Cercle extends Forme {
    constructor(public rayon: number) {
        super();
    }

    getSurface(): number {
        return Math.PI * this.rayon ** 2;
    }

    getPerimetre(): number {
        return 2 * Math.PI * this.rayon;
    }
}

let rectangle = new Rectangle(5, 10);
let cercle = new Cercle(4);

console.log("Rectangle");
console.log("Surface :", rectangle.getSurface());
console.log("Périmètre :", rectangle.getPerimetre());

console.log("\nCercle");
console.log("Surface :", cercle.getSurface().toFixed(2));
console.log("Périmètre :", cercle.getPerimetre().toFixed(2));