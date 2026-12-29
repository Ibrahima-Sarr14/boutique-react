
# Mini-boutique React

Application de mini-boutique développée avec React et TypeScript dans le cadre de l'Atelier 2.

## Installation

```bash
npm install
```

## Lancement du projet

```bash
npm run dev
```

## Fonctionnalités

- Affichage du catalogue de produits.
- Recherche de produits par nom.
- Filtrage par catégorie.
- Ajout de produits au panier.
- Modification des quantités.
- Suppression des produits du panier.
- Calcul automatique du nombre d'articles et du total.

## Questions de comparaison

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'atelier 1 ? Et dans l'atelier 2 ?

Dans l'atelier 1, ces fonctions étaient appelées manuellement pour actualiser l'affichage. Dans l'atelier 2, React actualise automatiquement l'affichage lorsque les états changent.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont repris de l'atelier 1, car ils contiennent les types, les données et les fonctions de calcul qui restent utilisables avec React.

### 3. Citez un avantage de React que vous avez ressenti, et une difficulté.

Un avantage de React est la réutilisation des composants et l'actualisation automatique de l'interface. Une difficulté rencontrée est la gestion des états et le passage des propriétés entre les composants.
