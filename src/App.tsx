
import Entete from "./components/Entete";
import Catalogue from "./components/Catalogue";
import { catalogue } from "./catalogue";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />

      <main className="page">
        <section>
          <Catalogue produits={catalogue} />
        </section>

        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;
