
import type { Produit } from "../types";
import { formatPrix } from "../outils";

type CarteProduitProps = {
  produit: Produit;
  onAjouter: (produit: Produit) => void;
};

function CarteProduit({ produit, onAjouter }: CarteProduitProps) {
  const epuise = produit.stock === 0;

  return (
    <article className="carte">
      <h3>{produit.nom}</h3>

      <p className="prix">{formatPrix(produit.prix)}</p>

      <p>Stock disponible : {produit.stock}</p>

      <button
        type="button"
        disabled={epuise}
        onClick={() => onAjouter(produit)}
      >
        {epuise ? "Épuisé" : "Ajouter au panier"}
      </button>
    </article>
  );
}

export default CarteProduit;
