
import { useState } from "react";
import Entete from "./components/Entete";
import Catalogue from "./components/Catalogue";
import Panier from "./components/Panier";
import BarreFiltres from "./components/BarreFiltres";
import { catalogue } from "./catalogue";
import {
  ajouterAuPanier,
  changerQuantite,
  nombreArticles,
  retirerDuPanier,
} from "./panier";
import type {
  LignePanier,
  Produit,
  Categorie,
} from "./types";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<Categorie | "toutes">("toutes");

  function gererAjout(produit: Produit) {
    setPanier((panierActuel) =>
      ajouterAuPanier(panierActuel, produit)
    );
  }

  function gererChangementQuantite(
    idProduit: number,
    ecart: number
  ) {
    setPanier((panierActuel) =>
      changerQuantite(panierActuel, idProduit, ecart)
    );
  }

  function gererSuppression(idProduit: number) {
    setPanier((panierActuel) =>
      retirerDuPanier(panierActuel, idProduit)
    );
  }

  const produitsFiltres = catalogue.filter((produit) => {
    const correspondRecherche = produit.nom
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const correspondCategorie =
      categorie === "toutes" ||
      produit.categorie === categorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />

          <Catalogue
            produits={produitsFiltres}
            onAjouter={gererAjout}
          />
        </section>

        <Panier
          lignes={panier}
          onChangerQuantite={gererChangementQuantite}
          onSupprimer={gererSuppression}
        />
      </main>
    </>
  );
}

export default App;
