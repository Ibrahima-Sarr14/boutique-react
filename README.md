# Mini-boutique React

Application de mini-boutique (catalogue, recherche, filtre et panier) développée avec React et TypeScript dans le cadre de l'Atelier 2.

## Installation et lancement

```bash
npm install
npm run dev
```

## Fonctionnalités

- Affichage du catalogue de produits.
- Recherche par nom et filtre par catégorie.
- Ajout de produits au panier.
- Modification des quantités et retrait d'un produit.
- Calcul automatique du nombre d'articles et du total.

## Questions de comparaison

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'atelier 1 ? Et dans l'atelier 2 ?

Dans l'atelier 1, afficherPanier() était appelée 7 fois et afficherCatalogue était utilisée 5 fois (3 appels directs et 2 écouteurs d'événements). Dans l'atelier 2, je ne les appelle jamais : quand un état change, React réaffiche automatiquement les composants concernés.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont identiques. Ils ne manipulent pas la page : ils contiennent seulement les types, les données et les calculs. Ils fonctionnent donc aussi bien avec React.

### 3. Citez un avantage de React que vous avez ressenti, et une difficulté.

Un avantage de React est la réutilisation des composants et l'actualisation automatique de l'interface. Une difficulté rencontrée est la gestion des états et le passage des props entre les composants.