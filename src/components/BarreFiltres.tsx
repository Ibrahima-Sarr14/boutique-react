
import type { Categorie } from "../types";

type BarreFiltresProps = {
  recherche: string;
  categorie: Categorie | "toutes";
  onRechercheChange: (valeur: string) => void;
  onCategorieChange: (valeur: Categorie | "toutes") => void;
};

function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="barre-filtres">
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />

      <select
        value={categorie}
        onChange={(e) =>
          onCategorieChange(e.target.value as Categorie | "toutes")
        }
      >
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}

export default BarreFiltres;
