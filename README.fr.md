Français | [English](README.md)

# Tableau Kanban

Un petit tableau Kanban à trois colonnes (À faire, En cours, Terminé) pour suivre des tâches. Les cartes se déplacent avec des boutons ou par glisser-déposer, et le tableau est gardé dans le navigateur. Écrit en HTML, CSS et JavaScript, sans bibliothèque ni serveur.

Site en ligne : https://zorojuro6.github.io/kanban/

## Fonctionnalités

- Ajout d'une carte, qui arrive dans « À faire »
- Déplacement d'une carte avec les boutons « ← » et « → », ou par glisser-déposer à la souris
- Modification du titre d'une carte : `Entrée` enregistre, `Échap` annule
- Suppression d'une carte
- Un titre vide, ou fait seulement d'espaces, est refusé avec un message
- Le tableau est enregistré dans le navigateur (`localStorage`) et rechargé à l'ouverture
- Les données enregistrées invalides sont ignorées, au lieu de bloquer la page
- Si le tableau est ouvert dans deux onglets, une modification dans l'un met à jour l'autre
- Utilisable entièrement au clavier, avec un contour de focus visible
- Les actions (déplacement, suppression, renommage) sont annoncées par une zone `aria-live`

## Utilisation

En ligne, il suffit d'ouvrir le lien du site.

En local, aucun serveur n'est nécessaire :

1. Cloner le dépôt :
   ```
   git clone https://github.com/Zorojuro6/kanban.git
   cd kanban
   ```
2. Ouvrir `index.html` dans un navigateur (double-clic).

## Comment ça marche

- Chaque carte est un objet `{ id, titre, colonne }`. Toutes les cartes sont dans **une seule liste** : déplacer une carte revient à changer sa colonne.
- L'`id` est stable : c'est lui qui identifie la carte, pas sa position, puisque les cartes changent de colonne et que des cartes sont supprimées. Au chargement, le prochain `id` est calculé à partir du plus grand `id` existant.
- Le glisser-déposer utilise les événements `dragstart`, `dragover` et `drop`. Les boutons « ← » et « → » restent disponibles : le glisser-déposer à la souris n'est pas utilisable au clavier.
- Chaque modification enregistre le tableau en JSON sous la clé `kanban.cartes`. Au chargement, chaque carte est vérifiée avant d'être utilisée.

## Structure

```
kanban/
├── index.html   # structure de la page
├── style.css    # styles
└── script.js    # logique, sauvegarde et chargement
```

## Limites connues

- Le tableau est gardé **dans ce navigateur, sur cet appareil** : il n'est pas partagé entre un téléphone et un ordinateur, et il disparaît si l'on vide les données du navigateur
- Impossible de changer l'ordre des cartes à l'intérieur d'une colonne : elles restent dans l'ordre de leur création
- Une seule carte peut être modifiée à la fois : ouvrir la modification d'une autre carte ferme la première sans l'enregistrer
- Un seul tableau, avec trois colonnes fixes
- La validation des données enregistrées ne vérifie pas que les `id` sont uniques
- Pas de tests automatiques : les vérifications ont été faites à la main
- Testé dans Microsoft Edge , aussi dans Chrome, et pas avec un lecteur d'écran

## Améliorations possibles

- Réordonner les cartes dans une colonne
- Plusieurs tableaux, ou des colonnes personnalisables
- Exporter et importer le tableau en JSON
- Écrire des tests automatiques pour la validation et les déplacements
