class CalculMoyenne {
    nombres: number[];

    constructor() {
        this.nombres = [];
    }

    ajout(nombre: number): void {
        this.nombres.push(nombre);
    }

    calcul(): number {
        let somme = 0;

        for (const nombre of this.nombres) {
            somme += nombre;
        }

        return somme / this.nombres.length;
    }
}

let moyenne = new CalculMoyenne();

moyenne.ajout(10);
moyenne.ajout(15);
moyenne.ajout(20);
moyenne.ajout(5);

console.log("Nombres :", moyenne.nombres);
console.log("Moyenne :", moyenne.calcul());