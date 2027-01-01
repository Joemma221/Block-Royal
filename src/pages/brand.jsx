
function Brand() {
  const values = [
    {
      number: "01",
      title: "AMBITION",
      description:
        "Toujours chercher à évoluer, progresser et repousser ses limites.",
    },
    {
      number: "02",
      title: "IDENTITÉ",
      description:
        "Assumer ses origines, sa personnalité et ce qui nous rend uniques.",
    },
    {
      number: "03",
      title: "AUDACE",
      description:
        "Oser être différent et créer ses propres opportunités.",
    },
    {
      number: "04",
      title: "FIERTÉ AFRICAINE",
      description:
        "Porter une identité forte et contribuer à faire rayonner notre créativité.",
    },
  ];

  return (
    <main className="inner-page">
      <section className="page-banner">
        <span className="eyebrow">QUI SOMMES-NOUS ?</span>
        <h1>NOTRE IDENTITÉ.</h1>
        <p>Notre vision. Notre ambition. Notre histoire.</p>
      </section>

      <section className="brand-story section-padding">
        <div className="brand-story-image"></div>

        <div className="brand-story-text">
          <span className="eyebrow">L'ESPRIT BLOK ROYAL</span>
          <h2>UNE MARQUE. UNE VISION.</h2>

          <p>
            BLOK ROYAL est une marque sénégalaise portée par une vision :
            représenter une jeunesse ambitieuse, créative et fière de
            son identité.
          </p>

          <p>
            Nous croyons en une génération qui refuse de se limiter,
            qui ose entreprendre et qui avance avec ses propres codes.
          </p>

          <p>
            À travers le streetwear, nous voulons exprimer cette énergie
            et proposer un style qui traverse les frontières.
          </p>
        </div>
      </section>

      <section className="vision-section section-padding">
        <span className="eyebrow">NOTRE VISION</span>
        <h2>INSPIRER UNE GÉNÉRATION QUI VOIT GRAND.</h2>
        <p>
          Nous voulons construire une marque qui dépasse le simple
          vêtement et qui représente un état d'esprit : celui de
          personnes qui ont des rêves, des objectifs et la détermination
          de les atteindre.
        </p>
      </section>

      <section className="values-section section-padding">
        <span className="eyebrow">CE QUI NOUS ANIME</span>
        <h2>NOS VALEURS</h2>

        <div className="values-grid">
          {values.map((value) => (
            <div className="value-card" key={value.number}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="brand-closing">
        <h2>
          NOS ORIGINES NOUS DÉFINISSENT.
          <br />
          NOS AMBITIONS NOUS PROPULSENT.
        </h2>
      </section>
    </main>
  );
}

export default Brand;
