const formulaire = document.querySelector("#formulaire");
const annonce = document.querySelector("#annonce");
const NOMS = ["À faire", "En cours", "Terminé"];
const COLONNES = ["afaire", "encours", "termine"];
const cartes = [];
let prochainId = 1;

function creerBouton(texte, etiquette, id, action) {
  const bouton = document.createElement("button");
  bouton.textContent = texte;
  bouton.setAttribute("aria-label", etiquette);
  bouton.dataset.carte = id;
  bouton.addEventListener("click", action);
  return bouton;
}

function afficher() {
  COLONNES.forEach((colonne, indexColonne) => {
    const liste = document.querySelector(`#${colonne}`);
    liste.textContent = "";
    cartes
      .filter((carte) => carte.colonne === colonne)
      .forEach((carte) => {
        const li = document.createElement("li");
        const titre = document.createElement("span");
        titre.textContent = carte.titre;
        li.append(titre);

        if (indexColonne > 0) {
          li.append(
            creerBouton("←", `Déplacer vers ${NOMS[indexColonne - 1]} : ${carte.titre}`, carte.id, () => deplacer(carte.id, -1))
          );
        }
        if (indexColonne < COLONNES.length - 1) {
          li.append(
            creerBouton("→", `Déplacer vers ${NOMS[indexColonne + 1]} : ${carte.titre}`, carte.id, () => deplacer(carte.id, 1))
          );
        }
        li.append(
          creerBouton("Supprimer", `Supprimer : ${carte.titre}`, carte.id, () => supprimer(carte.id))
        );
        liste.append(li);
      });
  });
}

function deplacer(id, decalage) {
  const carte = cartes.find((c) => c.id === id);
  const nouvelIndex = COLONNES.indexOf(carte.colonne) + decalage;
  if (nouvelIndex < 0 || nouvelIndex >= COLONNES.length) {
    return;
  }
  carte.colonne = COLONNES[nouvelIndex];
  afficher();
  annonce.textContent = `« ${carte.titre} » déplacée vers ${NOMS[nouvelIndex]}.`;
  document.querySelector(`[data-carte="${id}"]`).focus();
}

function supprimer(id) {
  const position = cartes.findIndex((c) => c.id === id);
  const carte = cartes[position];
  cartes.splice(position, 1);
  afficher();
  annonce.textContent = `« ${carte.titre} » supprimée.`;
  document.querySelector("#titre").focus();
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