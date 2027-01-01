import ProductCard from "./productCard";

function ProductGrid({
  items,
  selectedSizes,
  setSelectedSizes,
  addToCart,
  formatPrice,
}) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          selectedSize={selectedSizes[product.id] || product.sizes[0]}
          onSizeChange={(size) =>
            setSelectedSizes((previous) => ({
              ...previous,
              [product.id]: size,
            }))
          }
          onAddToCart={() => addToCart(product)}
          formatPrice={formatPrice}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
