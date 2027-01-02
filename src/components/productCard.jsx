
import { Plus } from "lucide-react";

function ProductCard({
  product,
  selectedSize,
  onSizeChange,
  onAddToCart,
  formatPrice,
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
  src={product.image_url}
  alt={product.name}
  onError={(event) => {
    event.currentTarget.style.display = "none";
  }}
/>

        <button
          className="product-add"
          onClick={onAddToCart}
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <span>{product.category}</span>
        </div>

        <strong>{formatPrice(product.price)}</strong>
      </div>

      <label className="size-select-label">
        Taille
        <select
          value={selectedSize}
          onChange={(event) => onSizeChange(event.target.value)}
        >
          {product.sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>

      <button
        className="button button-dark product-add-full"
        onClick={onAddToCart}
      >
        AJOUTER AU PANIER
      </button>
    </article>
  );
}

export default ProductCard;
