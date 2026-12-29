import type { LignePanier } from "../types";
import { formatPrix } from "../outils";
import { totalPanier } from "../panier";

type PanierProps = {
  lignes: LignePanier[];
  onChangerQuantite: (idProduit: number, ecart: number) => void;
  onRetirer: (idProduit: number) => void;
};

function Panier({ lignes, onChangerQuantite, onRetirer }: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>

      {lignes.length === 0 && <p>Votre panier est vide.</p>}

      <ul>
        {lignes.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.quantite} x {ligne.produit.nom} :{" "}
            {formatPrix(ligne.produit.prix * ligne.quantite)}
            <button type="button" onClick={() => onChangerQuantite(ligne.produit.id, -1)}>
              −
            </button>
            <button
              type="button"
              disabled={ligne.quantite >= ligne.produit.stock}
              onClick={() => onChangerQuantite(ligne.produit.id, 1)}
            >
              +
            </button>
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>

      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}

export default Panier;