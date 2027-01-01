import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { useEffect, useState } from "react";
import products from "./data/products";

import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import CartDrawer from "./components/cartDrawer";

import Home from "./pages/home";
import Shop from "./pages/shop";
import Brand from "./pages/brand";
import Lookbook from "./pages/lookbook";
import Contact from "./pages/contact";

import "./App.css";

// ==========================================
// CONFIGURATION
// ==========================================

const WHATSAPP_NUMBER = "221770000000";

// Formater les prix en FCFA.
function formatPrice(price) {
  return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
}

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

function App() {
  // Navigation
  const [page, setPage] = useState("accueil");

  // Panier sauvegardé dans le navigateur
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blok-royal-cart")) || [];
    } catch {
      return [];
    }
  });

  // États de l'interface
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // États de la boutique
  const [selectedCategory, setSelectedCategory] = useState("Tout voir");
  const [selectedSizes, setSelectedSizes] = useState({});

  // ==========================================
  // SAUVEGARDE DU PANIER
  // ==========================================

  useEffect(() => {
    localStorage.setItem("blok-royal-cart", JSON.stringify(cart));
  }, [cart]);

  // ==========================================
  // NAVIGATION
  // ==========================================

  const navLinks = [
    { label: "Accueil", value: "accueil" },
    { label: "Boutique", value: "boutique" },
    { label: "La marque", value: "marque" },
    { label: "Lookbook", value: "lookbook" },
    { label: "Contact", value: "contact" },
  ];

  function navigateTo(nextPage) {
  setPage(nextPage);
  setMobileMenuOpen(false);
  setCartOpen(false);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

  // ==========================================
  // GESTION DU PANIER
  // ==========================================

  function addToCart(product) {
    const size = selectedSizes[product.id] || product.sizes[0];

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          size,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  }

  function changeQuantity(id, size, amount) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id, size) {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  }

  // Calcul du nombre d'articles
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calcul du prix total
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ==========================================
  // COMMANDE WHATSAPP
  // ==========================================

  function checkout() {
    if (cart.length === 0) return;

    const orderDetails = cart
      .map(
        (item) =>
          `- ${item.name} | Taille : ${item.size} | Quantité : ${item.quantity} | ${formatPrice(item.price * item.quantity)}`
      )
      .join("\n");

    const message = `Bonjour BLOK ROYAL !\n\nJe souhaite passer une commande :\n\n${orderDetails}\n\nTotal : ${formatPrice(cartTotal)}\n\nMerci de me communiquer les modalités de livraison et de paiement.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  }

  // ==========================================
  // AFFICHAGE DES PAGES
  // ==========================================

  
return (
  <Routes>
    {/* Boutique publique */}
    <Route
      path="/"
      element={
        <>
          <div className="announcement-bar">
            BLOK ROYAL — UNE MARQUE SÉNÉGALAISE
          </div>

          <Header
            page={page}
            navigateTo={navigateTo}
            cartCount={cartCount}
            cartOpen={cartOpen}
            setCartOpen={setCartOpen}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
            navLinks={navLinks}
          />

          {page === "accueil" && (
            <Home
              navigateTo={navigateTo}
              products={products}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              addToCart={addToCart}
              formatPrice={formatPrice}
            />
          )}

          {page === "boutique" && (
            <Shop
              products={products}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              addToCart={addToCart}
              formatPrice={formatPrice}
            />
          )}

          {page === "marque" && <Brand />}
          {page === "lookbook" && <Lookbook />}
          {page === "contact" && (
            <Contact whatsappNumber={WHATSAPP_NUMBER} />
          )}

          <Footer
            navLinks={navLinks}
            navigateTo={navigateTo}
          />

          <CartDrawer
            cartOpen={cartOpen}
            setCartOpen={setCartOpen}
            cartCount={cartCount}
            cart={cart}
            navigateTo={navigateTo}
            formatPrice={formatPrice}
            changeQuantity={changeQuantity}
            removeFromCart={removeFromCart}
            cartTotal={cartTotal}
            checkout={checkout}
          />
        </>
      }
    />

    {/* Administration */}
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin" element={<AdminDashboard />} />

    {/* Page inconnue */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
}
export default App;
