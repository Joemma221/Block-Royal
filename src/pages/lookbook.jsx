
function Lookbook() {
  const images = [
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1000",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000",
    "https://images.unsplash.com/photo-1506629905607-d9b9c1a2a9b4?w=1000",
  ];

  return (
    <main className="inner-page">
      <section className="page-banner">
        <span className="eyebrow">L'UNIVERS BLOK ROYAL</span>
        <h1>LE LOOKBOOK</h1>
        <p>Le style est une expression. L'identité est une signature.</p>
      </section>

      <section className="lookbook-content section-padding">
        <p className="lookbook-description">
          Découvrez nos collections, nos inspirations et les différentes
          façons d'exprimer notre identité.
        </p>

        <div className="lookbook-grid">
          {images.map((image, index) => (
            <div className="lookbook-item" key={image}>
              <img
                src={image}
                alt={`Univers BLOK ROYAL ${index + 1}`}
              />
              <span>COLLECTION / 0{index + 1}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Lookbook;
