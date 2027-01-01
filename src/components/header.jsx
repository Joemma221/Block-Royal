
import { Menu, X, ShoppingBag } from "lucide-react";

function Header({
  page,
  navigateTo,
  cartCount,
  cartOpen,
  setCartOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  navLinks,
}) {
  return (
    <header className="header">
      <button
        className="mobile-menu-button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Ouvrir le menu"
      >
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>

      <button className="logo" onClick={() => navigateTo("accueil")}>
        BLOK ROYAL
        <span>EST. SENEGAL</span>
      </button>

      <nav className={`navigation ${mobileMenuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <button
            key={link.value}
            className={page === link.value ? "nav-link active" : "nav-link"}
            onClick={() => navigateTo(link.value)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <button
        className="cart-button"
        onClick={() => setCartOpen(true)}
        aria-label="Ouvrir le panier"
      >
        <ShoppingBag size={20} />
        <span>Panier</span>
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}

export default Header;
