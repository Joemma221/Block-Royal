
import {
  X,
  ShoppingBag,
  ArrowUpRight,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

function CartDrawer({
  cartOpen,
  setCartOpen,
  cartCount,
  cart,
  navigateTo,
  formatPrice,
  changeQuantity,
  removeFromCart,
  cartTotal,
  checkout,
}) {
  return (
    <>
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        />
      )}

      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <div>
            <span className="eyebrow">BLOK ROYAL</span>
            <h2>TON PANIER ({cartCount})</h2>
          </div>

          <button
            onClick={() => setCartOpen(false)}
            aria-label="Fermer le panier"
          >
            <X />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={38} />
              <h3>TON PANIER EST VIDE.</h3>
              <p>Découvre nos pièces et trouve ton style.</p>

              <button
                className="text-link"
                onClick={() => navigateTo("boutique")}
              >
                EXPLORER LA BOUTIQUE <ArrowUpRight size={16} />
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                className="cart-item"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <span>Taille : {item.size}</span>
                  <strong>{formatPrice(item.price)}</strong>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        changeQuantity(item.id, item.size, -1)
                      }
                      aria-label="Diminuer la quantité"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        changeQuantity(item.id, item.size, 1)
                      }
                      aria-label="Augmenter la quantité"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-item"
                  onClick={() => removeFromCart(item.id, item.size)}
                  aria-label="Supprimer cet article"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>SOUS-TOTAL</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>

            <p>
              Les frais de livraison seront confirmés par WhatsApp.
            </p>

            <button
              className="button button-dark checkout-button"
              onClick={checkout}
            >
              COMMANDER SUR WHATSAPP
              <ArrowUpRight size={18} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
