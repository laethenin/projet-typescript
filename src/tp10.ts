abstract class Operation {
    constructor(
        public date: string,
        public montant: number
    ) {}

    abstract getType(): string;
}

class Credit extends Operation {
    getType(): string {
        return "CREDIT";
    }
}

class Debit extends Operation {
    getType(): string {
        return "DEBIT";
    }
}

let operations: Operation[] = [
    new Credit("01/12/2026", 1000),
    new Debit("02/12/2026", 200),
    new Credit("03/12/2026", 500),
    new Debit("04/12/2026", 150)
];

for (const operation of operations) {
    console.log(`Date : ${operation.date}`);
    console.log(`Montant : ${operation.montant} €`);
    console.log("------------------");
}

let montantGlobal = 0;

for (let operation of operations) {
    console.log(
        `Date : ${operation.date} | Montant : ${operation.montant} € | Type : ${operation.getType()}`
    );

    if (operation.getType() === "CREDIT") {
        montantGlobal += operation.montant;
    } else {
        montantGlobal -= operation.montant;
    }
}

console.log("\nMontant global :", montantGlobal, "€");