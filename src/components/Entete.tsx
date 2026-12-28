type EnteteProps = {
  nombreArticles: number;
};

function Entete({ nombreArticles }: EnteteProps) {
  return (
    <header className="entete">
      <h1>Mini-boutique</h1>
      <p>Panier : {nombreArticles} article(s)</p>
    </header>
  );
}

export default Entete;