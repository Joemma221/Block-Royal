import { useEffect, useState } from "react";
import ProductForm from "./ProductForm";

import {
  getProducts,
  deleteProduct,
} from "../../services/productService";

function formatPrice(price) {
  return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
}

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [showForm, setShowForm] = useState(false);
const [refreshKey, setRefreshKey] = useState(0);
const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Erreur chargement produits :", err);
        setError("Impossible de charger les produits.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
    }, [refreshKey]);

    async function handleDeleteProduct(product) {
  const confirmed = window.confirm(
    `Voulez-vous vraiment supprimer "${product.name}" ?`
  );

  if (!confirmed) return;

  try {
    await deleteProduct(product.id);

    setProducts((previous) =>
      previous.filter((item) => item.id !== product.id)
    );

  } catch (err) {
    console.error("Erreur suppression :", err);
    alert("Impossible de supprimer ce produit.");
  }
}

  return (
    <main className="admin-products-page">
      <div className="admin-products-header">
        <div>
          <p className="admin-eyebrow">INVENTAIRE</p>
          <h1>Produits</h1>
          <p>Gérez le catalogue BLOK ROYAL.</p>
        </div>

        <button
  className="admin-add-button"
  type="button"
  onClick={() => {
  setEditingProduct(null);
  setShowForm(true);
}}
>
  + Ajouter un produit
</button>
      </div>

{(showForm || editingProduct) && (
  <ProductForm
    initialProduct={editingProduct}
    onCancel={() => {
      setShowForm(false);
      setEditingProduct(null);
    }}
    onSuccess={() => {
      setShowForm(false);
      setEditingProduct(null);
      setRefreshKey((previous) => previous + 1);
    }}
  />
)}

      <div className="admin-products-summary">
        <div>
          <span>Total des produits</span>
          <strong>{products.length}</strong>
        </div>
        <div>
          <span>Produits actifs</span>
          <strong>
            {products.filter((product) => product.is_active).length}
          </strong>
        </div>
      </div>

      <section className="admin-products-table">
        {loading ? (
          <p className="admin-products-message">
            Chargement des produits...
          </p>
        ) : error ? (
          <p className="admin-products-error">{error}</p>
        ) : products.length === 0 ? (
          <div className="admin-products-message">
            <h3>Aucun produit pour le moment</h3>
            <p>Votre catalogue Supabase est encore vide.</p>
          </div>
        ) : (
          <div className="admin-products-scroll">
            <table>
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Catégorie</th>
                  <th>Prix</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-product-name">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                          />
                        ) : (
                          <div className="admin-product-placeholder">
                            BR
                          </div>
                        )}

                        <strong>{product.name}</strong>
                      </div>
                    </td>

                    <td>{product.category || "Non classé"}</td>
                    <td>{formatPrice(product.price)}</td>
                    <td>
                      <span
                        className={
                          product.is_active
                            ? "admin-status active"
                            : "admin-status inactive"
                        }
                      >
                        {product.is_active ? "Actif" : "Inactif"}
                      </span>
                    </td>
                    <td>
  <div className="admin-product-actions">
    <button
      type="button"
      className="admin-edit-button"
      onClick={() => {
  setShowForm(false);
  setEditingProduct(product);
}}
    >
      Modifier
    </button>

    <button
      type="button"
      className="admin-delete-button"
      onClick={() => handleDeleteProduct(product)}
    >
      Supprimer
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
