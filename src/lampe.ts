class Lampe {
  allumee: boolean = false;

  allumer(): void {
    this.allumee = true;
  }

  eteindre(): void {
    this.allumee = false;
  }

  estAllumee(): boolean {
    return this.allumee;
  }
}

let lampe = new Lampe();

console.log("Lampe allumée ?", lampe.estAllumee());

lampe.allumer();
console.log("Lampe allumée ?", lampe.estAllumee());

lampe.eteindre();
console.log("Lampe allumée ?", lampe.estAllumee());