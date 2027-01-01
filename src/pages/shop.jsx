
import ProductGrid from "../components/productGrid";

function Shop({
  products,
  selectedCategory,
  setSelectedCategory,
  selectedSizes,
  setSelectedSizes,
  addToCart,
  formatPrice,
}) {
  const categories = [
    "Tout voir",
    "T-shirts",
    "Hoodies",
    "Sweats",
    "Accessoires",
  ];

  const filteredProducts =
    selectedCategory === "Tout voir"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <main className="inner-page">
      <section className="page-banner">
        <span className="eyebrow">BLOK ROYAL COLLECTION</span>
        <h1>LA BOUTIQUE</h1>
        <p>Porte ton identité. Affirme ton style.</p>
      </section>

      <section className="shop-content section-padding">
        <div className="shop-toolbar">
          <span>{filteredProducts.length} PIÈCES</span>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "selected" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ProductGrid
          items={filteredProducts}
          selectedSizes={selectedSizes}
          setSelectedSizes={setSelectedSizes}
          addToCart={addToCart}
          formatPrice={formatPrice}
        />
      </section>
    </main>
  );
}

export default Shop;
