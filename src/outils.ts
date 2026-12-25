import type { Produit, Tri, LignePanier } from "./types";

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "aucun":
      return produits;
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom));
  }
}

const formateur = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export function estTri(valeur: string): valeur is Tri {
  return (
    valeur === "aucun" ||
    valeur === "prix-croissant" ||
    valeur === "prix-decroissant" ||
    valeur === "nom"
  );
}

export function panierVersTexte(panier: LignePanier[]): string {
  const lignes = panier.map((ligne) => ({
    id: ligne.produit.id,
    quantite: ligne.quantite,
  }));

  return JSON.stringify(lignes);
}

export function texteVersPanier(texte: string | null, catalogue: Produit[]): LignePanier[] {
  if (texte === null) return []; // rien n'a été enregistré

  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return []; // texte abîmé
  }

  if (!Array.isArray(donnees)) return []; // ce n'est pas une liste

  const panier: LignePanier[] = [];

  for (const element of donnees as unknown[]) {
    // la ligne doit être un objet avec id et quantite
    if (typeof element !== "object" || element === null) continue;
    if (!("id" in element) || !("quantite" in element)) continue;
    if (typeof element.quantite !== "number") continue;
    if (!Number.isInteger(element.quantite) || element.quantite < 1) continue;

    const produit = catalogue.find((p) => p.id === element.id);
    if (!produit || produit.stock === 0) continue; // disparu ou épuisé

    const quantite = Math.min(element.quantite, produit.stock);
    panier.push({ produit, quantite });
  }

  return panier;
}