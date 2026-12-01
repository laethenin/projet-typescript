abstract class Piece {
    constructor(
        public superficie: number,
        public etage: number
    ) {}
}

class Chambre extends Piece {}

class Cuisine extends Piece {}

class Salon extends Piece {}

class SalleDeBain extends Piece {}

class WC extends Piece {}

class Maison {
    private pieces: Piece[] = [];

    ajouterPiece(piece: Piece): void {
        this.pieces.push(piece);
    }

    superficieTotale(): number {
        let total = 0;

        for (let piece of this.pieces) {
            total += piece.superficie;
        }

        return total;
    }

    superficieEtage(numeroEtage: number): number {
        let total = 0;

        for (let piece of this.pieces) {
            if (piece.etage === numeroEtage) {
                total += piece.superficie;
            }
        }

        return total;
    }
}

let maison = new Maison();

maison.ajouterPiece(new Salon(30, 0));
maison.ajouterPiece(new Cuisine(15, 0));
maison.ajouterPiece(new WC(3, 0));

maison.ajouterPiece(new Chambre(12, 1));
maison.ajouterPiece(new Chambre(14, 1));
maison.ajouterPiece(new SalleDeBain(8, 1));

console.log("Superficie totale :", maison.superficieTotale(), "m²");
console.log("Superficie RDC :", maison.superficieEtage(0), "m²");
console.log("Superficie étage 1 :", maison.superficieEtage(1), "m²");