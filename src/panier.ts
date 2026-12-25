import type { LignePanier, Produit, Resume } from "./types";
export const CODE_PROMO = "TERANGA10";
export const SEUIL_LIVRAISON_OFFERTE = 30000;
export const FRAIS_LIVRAISON = 2000;

export function quantiteDans(panier: LignePanier[], idProduit: number): number {
  const ligne = panier.find((l) => l.produit.id === idProduit);
  return ligne ? ligne.quantite : 0;
}

export function ajouterAuPanier(
  panier: LignePanier[],
  produit: Produit
): LignePanier[] {
  if (quantiteDans(panier, produit.id) >= produit.stock) return panier;

  const existe = panier.some((ligne) => ligne.produit.id === produit.id);

  if (!existe) {
    return [...panier, { produit, quantite: 1 }];
  }

  return panier.map((ligne) =>
    ligne.produit.id === produit.id
      ? { ...ligne, quantite: ligne.quantite + 1 }
      : ligne
  );
}

export function changerQuantite(
  panier: LignePanier[],
  idProduit: number,
  ecart: number
): LignePanier[] {
  return panier
    .map((ligne) =>
      ligne.produit.id === idProduit
        ? { ...ligne, quantite: Math.min(ligne.quantite + ecart, ligne.produit.stock) }
        : ligne
    )
    .filter((ligne) => ligne.quantite > 0);
}

export function retirerDuPanier(
  panier: LignePanier[],
  id: number
): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== id);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((somme, ligne) => somme + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );
}

export function codeValide(code: string): boolean {
  return code.trim().toUpperCase() === CODE_PROMO;
}

export function resumeCommande(panier: LignePanier[], code: string): Resume {
  const sousTotal = totalPanier(panier);
  const remise = codeValide(code) ? Math.round(sousTotal * 0.1) : 0;
  const apresRemise = sousTotal - remise;
  const livraison =
    panier.length === 0 || apresRemise >= SEUIL_LIVRAISON_OFFERTE ? 0 : FRAIS_LIVRAISON;

  return { sousTotal, remise, livraison, total: apresRemise + livraison };
}