
import type { LignePanier } from "../types";
import { formatPrix } from "../outils";

type PanierProps = {
  lignes: LignePanier[];
  onChangerQuantite: (idProduit: number, ecart: number) => void;
  onSupprimer: (idProduit: number) => void;
};

function Panier({
  lignes,
  onChangerQuantite,
  onSupprimer,
}: PanierProps) {
  const sousTotal = lignes.reduce(
    (total, ligne) =>
      total + ligne.produit.prix * ligne.quantite,
    0
  );

  return (
    <aside className="panier">
      <h2>Mon panier</h2>

      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          {lignes.map((ligne) => (
            <div key={ligne.produit.id}>
              <p>{ligne.produit.nom}</p>

              <p>
                Prix : {formatPrix(ligne.produit.prix)}
              </p>

              <p>
                Sous-total :{" "}
                {formatPrix(
                  ligne.produit.prix * ligne.quantite
                )}
              </p>

              <button
                type="button"
                onClick={() =>
                  onChangerQuantite(ligne.produit.id, -1)
                }
              >
                −
              </button>

              <span> {ligne.quantite} </span>

              <button
                type="button"
                disabled={
                  ligne.quantite >= ligne.produit.stock
                }
                onClick={() =>
                  onChangerQuantite(ligne.produit.id, 1)
                }
              >
                +
              </button>

              <button
                type="button"
                onClick={() => onSupprimer(ligne.produit.id)}
              >
                Supprimer
              </button>
            </div>
          ))}

          <hr />

          <h3>Total : {formatPrix(sousTotal)}</h3>
        </>
      )}
    </aside>
  );
}

export default Panier;
