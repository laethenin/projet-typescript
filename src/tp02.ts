type Ville = {
    nom: string;
    population: number;
};

function isVille(value: unknown): value is Ville {
    return (
        typeof value === "object" &&
        value !== null &&
        "nom" in value &&
        "population" in value &&
        typeof (value as Ville).nom === "string" &&
        typeof (value as Ville).population === "number"
    );
}

const v: unknown = {
    nom: "Tokyo",
    population: 14200000
};

if (isVille(v)) {
    console.log(`Nom : ${v.nom}`);
    console.log(`Population : ${v.population}`);
}