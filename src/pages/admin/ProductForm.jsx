
import { useEffect, useState } from "react";
import {
  createProduct,
  updateProduct,
  uploadProductImage,
} from "../../services/productService";
import { supabase } from "../../lib/supabase";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const INITIAL_STOCKS = {
  XS: 0,
  S: 0,
  M: 0,
  L: 0,
  XL: 0,
  XXL: 0,
};

export default function ProductForm({
  onSuccess,
  onCancel,
  initialProduct = null,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("T-shirts");
  const [image, setImage] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState("");
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingVariants, setLoadingVariants] = useState(false);
  const [error, setError] = useState("");

  // Préremplir le formulaire en mode modification
  useEffect(() => {
    async function loadProductData() {
      if (!initialProduct) return;

      setName(initialProduct.name || "");
      setDescription(initialProduct.description || "");
      setPrice(String(initialProduct.price ?? ""));
      setCategory(initialProduct.category || "T-shirts");
      setCurrentImageUrl(initialProduct.image_url || "");
      setIsActive(initialProduct.is_active ?? true);

      try {
        setLoadingVariants(true);

        const { data, error } = await supabase
          .from("product_variants")
          .select("size, stock")
          .eq("product_id", initialProduct.id);

        if (error) throw error;

        const loadedStocks = { ...INITIAL_STOCKS };

        data.forEach((variant) => {
          if (SIZES.includes(variant.size)) {
            loadedStocks[variant.size] = variant.stock;
          }
        });

        setStocks(loadedStocks);
      } catch (err) {
        console.error(err);
        setError("Impossible de récupérer les stocks.");
      } finally {
        setLoadingVariants(false);
      }
    }

    loadProductData();
  }, [initialProduct]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!name.trim() || price === "" || Number(price) < 0) {
      setError("Vérifiez le nom et le prix du produit.");
      return;
    }

    if (!initialProduct && !image) {
      setError("Veuillez sélectionner une image.");
      return;
    }

    const selectedSizes = SIZES.filter(
      (size) => Number(stocks[size]) > 0
    );

    if (selectedSizes.length === 0) {
      setError("Ajoutez du stock à au moins une taille.");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = currentImageUrl;

      if (image) {
        imageUrl = await uploadProductImage(image);
      }

      const productData = {
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        category,
        image_url: imageUrl,
        is_active: isActive,
      };

      let product;

      if (initialProduct) {
        product = await updateProduct(initialProduct.id, productData);
      } else {
        product = await createProduct(productData);
      }

      const variants = selectedSizes.map((size) => ({
        product_id: product.id,
        size,
        stock: Number(stocks[size]),
        sku: `${product.id}-${size}`,
      }));

      const { error: variantError } = await supabase
        .from("product_variants")
        .upsert(variants, {
          onConflict: "product_id,size",
        });

      if (variantError) throw variantError;

      if (initialProduct) {
        const { error: deleteError } = await supabase
          .from("product_variants")
          .delete()
          .eq("product_id", product.id)
          .not("size", "in", `(${selectedSizes.join(",")})`);

        if (deleteError) throw deleteError;
      }

      onSuccess();
    } catch (err) {
      console.error(err);
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  function updateStock(size, value) {
    setStocks((previous) => ({
      ...previous,
      [size]: value,
    }));
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="product-form-heading">
        <div>
          <p className="admin-eyebrow">
            {initialProduct ? "MODIFICATION" : "NOUVEAU PRODUIT"}
          </p>
          <h2>
            {initialProduct ? "Modifier le produit" : "Ajouter un produit"}
          </h2>
        </div>

        <button type="button" onClick={onCancel}>
          Fermer
        </button>
      </div>

      {loadingVariants ? (
        <p>Chargement des informations du produit...</p>
      ) : (
        <>
          <div className="product-form-grid">
            <label>
              Nom du produit *
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex : BLOK SIGNATURE TEE"
                required
              />
            </label>

            <label>
              Prix (FCFA) *
              <input
                type="number"
                min="0"
                step="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="15000"
                required
              />
            </label>

            <label>
              Catégorie *
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>T-shirts</option>
                <option>Hoodies</option>
                <option>Sweats</option>
                <option>Accessoires</option>
              </select>
            </label>

            <label>
              Photo du produit *
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => setImage(e.target.files[0] || null)}
                required={!initialProduct}
              />
              {image && <span>{image.name}</span>}
              {currentImageUrl && !image && (
                <span>Une photo est déjà enregistrée.</span>
              )}
            </label>
          </div>

          <label className="product-form-description">
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Présentez votre produit..."
              rows="4"
            />
          </label>

          <div className="product-form-stock">
            <h3>Stock par taille</h3>

            <div className="product-form-sizes">
              {SIZES.map((size) => (
                <label key={size}>
                  <span>{size}</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={stocks[size]}
                    onChange={(e) => updateStock(size, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </div>

          <label className="product-form-active">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Produit visible dans la boutique
          </label>
        </>
      )}

      {error && <p className="product-form-error">{error}</p>}

      <div className="product-form-actions">
        <button type="button" onClick={onCancel}>
          Annuler
        </button>

        <button
          type="submit"
          disabled={loading || loadingVariants}
        >
          {loading
            ? "Enregistrement..."
            : initialProduct
              ? "Enregistrer les modifications"
              : "Enregistrer le produit"}
        </button>
      </div>
    </form>
  );
}
