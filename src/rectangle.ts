class Rectangle {
  largeur: number;
  longueur: number;

  constructor(largeur: number, longueur: number) {
    this.largeur = largeur;
    this.longueur = longueur;
  }

  getSurface(): number {
    return this.largeur * this.longueur;
  }

  getPerimetre(): number {
    return 2 * (this.largeur + this.longueur);
  }
}

let rectangle = new Rectangle(5, 8);

console.log("Largeur :", rectangle.largeur);
console.log("Longueur :", rectangle.longueur);
console.log("Surface :", rectangle.getSurface());
console.log("Périmètre :", rectangle.getPerimetre());