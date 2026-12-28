
import type { Produit } from "../types";
import CarteProduit from "./CarteProduit";

type CatalogueProps = {
  produits: Produit[];
  onAjouter: (produit: Produit) => void;
};

function Catalogue({ produits, onAjouter }: CatalogueProps) {
  if (produits.length === 0) {
    return <p>Aucun produit ne correspond à votre recherche.</p>;
  }

  return (
    <div className="grille">
      {produits.map((produit) => (
        <CarteProduit
          key={produit.id}
          produit={produit}
          onAjouter={onAjouter}
        />
      ))}
    </div>
  );
}

export default Catalogue;
