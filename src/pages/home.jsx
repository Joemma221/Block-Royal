
import { ArrowUpRight } from "lucide-react";
import ProductGrid from "../components/productGrid";

function Home({
  navigateTo,
  products,
  selectedSizes,
  setSelectedSizes,
  addToCart,
  formatPrice,
}) {
  return (
    <>
      <section className="hero">
        <div className="hero-background"></div>

        <div className="hero-content">
          <span className="eyebrow">
            UNE MARQUE SÉNÉGALAISE · DAKAR
          </span>

          <h1>
            NÉ POUR
            <br />
            ALLER PLUS LOIN.
          </h1>

          <p>
            Une jeunesse. Une ambition.
            <br />
            Une identité sans frontières.
          </p>

          <button
            className="button button-light"
            onClick={() => navigateTo("boutique")}
          >
            DÉCOUVRIR LA COLLECTION
            <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="hero-bottom">
          <span>01 / BLOK ROYAL</span>
          <span>IDENTITÉ · AMBITION · AUDACE</span>
        </div>
      </section>

      <section className="intro section-padding">
        <span className="eyebrow">
          PLUS QU'UN STYLE. UN ÉTAT D'ESPRIT.
        </span>

        <h2>
          UNE GÉNÉRATION
          <br />
          QUI VOIT GRAND.
        </h2>

        <p>
          BLOK ROYAL incarne une génération ambitieuse, libre et
          déterminée à tracer sa propre voie.
          <br />
          <br />
          Inspirée par l'énergie de la jeunesse africaine et portée
          par une vision moderne du streetwear, la marque associe
          caractère, identité et élégance.
        </p>

        <button
          className="text-link"
          onClick={() => navigateTo("marque")}
        >
          DÉCOUVRIR NOTRE HISTOIRE <ArrowUpRight size={16} />
        </button>
      </section>

      <section className="featured section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LA SÉLECTION BLOK ROYAL</span>
            <h2>NOS PIÈCES</h2>
          </div>

          <button
            className="text-link"
            onClick={() => navigateTo("boutique")}
          >
            TOUT VOIR <ArrowUpRight size={16} />
          </button>
        </div>

        <ProductGrid
          items={products.slice(0, 3)}
          selectedSizes={selectedSizes}
          setSelectedSizes={setSelectedSizes}
          addToCart={addToCart}
          formatPrice={formatPrice}
        />
      </section>

      <section className="manifesto">
        <div className="manifesto-content">
          <span className="eyebrow">NOTRE ÉTAT D'ESPRIT</span>

          <h2>
            NOS ORIGINES NOUS DÉFINISSENT.
            <br />
            NOS AMBITIONS NOUS PROPULSENT.
          </h2>

          <p>
            Nous venons d'un continent riche en histoires,
            en créativité et en talents. Notre regard est tourné
            vers demain.
          </p>

          <button
            className="button button-light"
            onClick={() => navigateTo("marque")}
          >
            EN SAVOIR PLUS <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <section className="lookbook-preview section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow">L'UNIVERS BLOK ROYAL</span>
            <h2>UNE GÉNÉRATION. PLUSIEURS EXPRESSIONS.</h2>
          </div>
        </div>

        <div className="lookbook-preview-image"></div>

        <button
          className="text-link"
          onClick={() => navigateTo("lookbook")}
        >
          EXPLORER LE LOOKBOOK <ArrowUpRight size={16} />
        </button>
      </section>
    </>
  );
}

export default Home;
