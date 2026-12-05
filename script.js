const formulaire = document.querySelector("#formulaire");
const COLONNES = ["afaire", "encours", "termine"];
const cartes = [];
let prochainId = 1;

function afficher() {
    COLONNES.forEach((colonne) => {
        const liste = document.querySelector(`#${colonne}`);
        liste.textContent = "";
        cartes
           .filter((carte) => carte.colonne === colonne)
           .forEach((carte) => {
            const li = document.createElement("li");
            li.textContent = carte.titre;
            liste.append(li);
           });
    });
}

formulaire.addEventListener("submit", (evement) => {
    evement.preventDefault();
    const titre = document.querySelector("#titre").value.trim();
    if (titre === "") {
        return;
    }
    cartes.push({ id: prochainId, titre, colonne: "afaire"});
    prochainId += 1;
    formulaire.reset();
    afficher();
});