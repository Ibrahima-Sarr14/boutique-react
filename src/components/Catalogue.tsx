
import type { Produit } from "../types";
import CarteProduit from "./CarteProduit";

type CatalogueProps = {
  produits: Produit[];
};

function Catalogue({ produits }: CatalogueProps) {
  if (produits.length === 0) {
    return <p>Aucun produit ne correspond à votre recherche.</p>;
  }

  return (
    <div className="grille">
      {produits.map((produit) => (
        <CarteProduit key={produit.id} produit={produit} />
      ))}
    </div>
  );
}

export default Catalogue;
