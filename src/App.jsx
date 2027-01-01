
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingBag,
  Plus,
  Minus,
  ArrowUpRight,
  Camera,
  Trash2,
} from "lucide-react";
import "./App.css";

// ==========================================
// CONFIGURATION
// ==========================================

// Remplace ce numéro par le vrai numéro WhatsApp de BLOK ROYAL.
// Format international sans + ni espaces.
const WHATSAPP_NUMBER = "221770000000";

// Produits de démonstration.
// Remplace les noms, prix et images par les vrais produits.
const products = [
  {
    id: 1,
    name: "SIGNATURE TEE",
    category: "T-shirts",
    price: 15000,
    color: "Noir",
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
  },
  {
    id: 2,
    name: "ROYAL ESSENTIAL",
    category: "T-shirts",
    price: 12000,
    color: "Blanc",
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900",
  },
  {
    id: 3,
    name: "BLOK HOODIE",
    category: "Hoodies",
    price: 28000,
    color: "Noir",
    sizes: ["M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900",
  },
  {
    id: 4,
    name: "ROYAL STREET",
    category: "Sweats",
    price: 25000,
    color: "Gris",
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=900",
  },
];

// Formater les prix en FCFA.
function formatPrice(price) {
  return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
}

// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

function App() {
  const [page, setPage] = useState("accueil");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blok-royal-cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Tout voir");
  const [selectedSizes, setSelectedSizes] = useState({});
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Sauvegarder le panier à chaque modification.
  useEffect(() => {
    localStorage.setItem("blok-royal-cart", JSON.stringify(cart));
  }, [cart]);

  // Fermer les menus lorsqu'on change de page.
  function navigateTo(nextPage) {
    setPage(nextPage);
    setMobileMenuOpen(false);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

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
  // NAVIGATION
  // ==========================================

  const navLinks = [
    { label: "Accueil", value: "accueil" },
    { label: "Boutique", value: "boutique" },
    { label: "La marque", value: "marque" },
    { label: "Lookbook", value: "lookbook" },
    { label: "Contact", value: "contact" },
  ];

  // ==========================================
  // COMPOSANT HEADER
  // ==========================================

  function Header() {
    return (
      <header className="header">
        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Ouvrir le menu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>

        <button
          className="logo"
          onClick={() => navigateTo("accueil")}
        >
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

  // ==========================================
  // COMPOSANT FOOTER
  // ==========================================

  function Footer() {
    return (
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <h2>BLOK ROYAL</h2>
            <p>NÉ POUR ALLER PLUS LOIN.</p>
            <span>
              Une jeunesse. Une ambition.
              <br />
              Une identité sans frontières.
            </span>
          </div>

          <div className="footer-column">
            <h4>NAVIGATION</h4>
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => navigateTo(link.value)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="footer-column">
            <h4>RESTONS CONNECTÉS</h4>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">
              <Camera size={16} /> Instagram
            </a>
            <button onClick={() => navigateTo("contact")}>
              Nous contacter
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 BLOK ROYAL. Tous droits réservés.</span>
          <span>UNE MARQUE SÉNÉGALAISE.</span>
        </div>
      </footer>
    );
  }

  // ==========================================
  // PAGE ACCUEIL
  // ==========================================

  function HomePage() {
    return (
      <>
        <section className="hero">
          <div className="hero-background"></div>
          <div className="hero-content">
            <span className="eyebrow">
              UNE MARQUE SÉNÉGALAISE · DAKAR
            </span>

            <h1>
              NÉ POUR
              <br />
              ALLER PLUS LOIN.
            </h1>

            <p>
              Une jeunesse. Une ambition.
              <br />
              Une identité sans frontières.
            </p>

            <button
              className="button button-light"
              onClick={() => navigateTo("boutique")}
            >
              DÉCOUVRIR LA COLLECTION
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="hero-bottom">
            <span>01 / BLOK ROYAL</span>
            <span>IDENTITÉ · AMBITION · AUDACE</span>
          </div>
        </section>

        <section className="intro section-padding">
          <span className="eyebrow">PLUS QU'UN STYLE. UN ÉTAT D'ESPRIT.</span>

          <h2>
            UNE GÉNÉRATION
            <br />
            QUI VOIT GRAND.
          </h2>

          <p>
            BLOK ROYAL incarne une génération ambitieuse, libre et
            déterminée à tracer sa propre voie.
            <br />
            <br />
            Inspirée par l'énergie de la jeunesse africaine et portée
            par une vision moderne du streetwear, la marque associe
            caractère, identité et élégance.
          </p>

          <button
            className="text-link"
            onClick={() => navigateTo("marque")}
          >
            DÉCOUVRIR NOTRE HISTOIRE <ArrowUpRight size={16} />
          </button>
        </section>

        <section className="featured section-padding">
          <div className="section-heading">
            <div>
              <span className="eyebrow">LA SÉLECTION BLOK ROYAL</span>
              <h2>NOS PIÈCES</h2>
            </div>

            <button
              className="text-link"
              onClick={() => navigateTo("boutique")}
            >
              TOUT VOIR <ArrowUpRight size={16} />
            </button>
          </div>

          {ProductGrid({ items: products.slice(0, 3) })}
        </section>

        <section className="manifesto">
          <div className="manifesto-content">
            <span className="eyebrow">NOTRE ÉTAT D'ESPRIT</span>
            <h2>
              NOS ORIGINES NOUS DÉFINISSENT.
              <br />
              NOS AMBITIONS NOUS PROPULSENT.
            </h2>
            <p>
              Nous venons d'un continent riche en histoires,
              en créativité et en talents. Notre regard est tourné
              vers demain.
            </p>
            <button
              className="button button-light"
              onClick={() => navigateTo("marque")}
            >
              EN SAVOIR PLUS <ArrowUpRight size={18} />
            </button>
          </div>
        </section>

        <section className="lookbook-preview section-padding">
          <div className="section-heading">
            <div>
              <span className="eyebrow">L'UNIVERS BLOK ROYAL</span>
              <h2>UNE GÉNÉRATION. PLUSIEURS EXPRESSIONS.</h2>
            </div>
          </div>

          <div className="lookbook-preview-image"></div>

          <button
            className="text-link"
            onClick={() => navigateTo("lookbook")}
          >
            EXPLORER LE LOOKBOOK <ArrowUpRight size={16} />
          </button>
        </section>
      </>
    );
  }

  // ==========================================
  // GRILLE DE PRODUITS
  // ==========================================

  function ProductGrid({ items }) {
    return (
      <div className="product-grid">
        {items.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <button
                className="product-add"
                onClick={() => addToCart(product)}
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
                value={selectedSizes[product.id] || product.sizes[0]}
                onChange={(event) =>
                  setSelectedSizes({
                    ...selectedSizes,
                    [product.id]: event.target.value,
                  })
                }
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
              onClick={() => addToCart(product)}
            >
              AJOUTER AU PANIER
            </button>
          </article>
        ))}
      </div>
    );
  }

  // ==========================================
  // PAGE BOUTIQUE
  // ==========================================

  function ShopPage() {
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

          {ProductGrid({ items: filteredProducts })}
        </section>
      </main>
    );
  }

  // ==========================================
  // PAGE LA MARQUE
  // ==========================================

  function BrandPage() {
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

  // ==========================================
  // PAGE LOOKBOOK
  // ==========================================

  function LookbookPage() {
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

  // ==========================================
  // PAGE CONTACT
  // ==========================================

  function ContactPage() {
    function handleContactSubmit(event) {
      event.preventDefault();

      const message = `Bonjour BLOK ROYAL !\n\nNom : ${contactForm.name}\nE-mail : ${contactForm.email}\nSujet : ${contactForm.subject}\n\nMessage :\n${contactForm.message}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      window.open(url, "_blank");
    }

    return (
      <main className="inner-page">
        <section className="page-banner">
          <span className="eyebrow">NOUS SOMMES À VOTRE ÉCOUTE</span>
          <h1>CONTACT</h1>
          <p>Une question ? Une idée ? Parlons ensemble.</p>
        </section>

        <section className="contact-content section-padding">
          <div className="contact-info">
            <span className="eyebrow">RESTONS EN CONTACT</span>
            <h2>ON VOUS ÉCOUTE.</h2>

            <div className="contact-item">
              <h3>WHATSAPP</h3>
              <p>Pour toute question ou commande.</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
              >
                NOUS CONTACTER <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-item">
              <h3>INSTAGRAM</h3>
              <p>Suivez nos actualités et nos collections.</p>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                NOUS SUIVRE <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              NOM COMPLET
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(event) =>
                  setContactForm({
                    ...contactForm,
                    name: event.target.value,
                  })
                }
                placeholder="Votre nom"
              />
            </label>

            <label>
              ADRESSE E-MAIL
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(event) =>
                  setContactForm({
                    ...contactForm,
                    email: event.target.value,
                  })
                }
                placeholder="exemple@email.com"
              />
            </label>

            <label>
              SUJET
              <input
                type="text"
                required
                value={contactForm.subject}
                onChange={(event) =>
                  setContactForm({
                    ...contactForm,
                    subject: event.target.value,
                  })
                }
                placeholder="Objet de votre demande"
              />
            </label>

            <label>
              VOTRE MESSAGE
              <textarea
                required
                rows="5"
                value={contactForm.message}
                onChange={(event) =>
                  setContactForm({
                    ...contactForm,
                    message: event.target.value,
                  })
                }
                placeholder="Écrivez votre message ici..."
              />
            </label>

            <button
              className="button button-dark"
              type="submit"
            >
              ENVOYER LE MESSAGE <ArrowUpRight size={18} />
            </button>

            <small>
              Ce formulaire prépare un message WhatsApp. Il n'envoie pas
              encore d'e-mail.
            </small>
          </form>
        </section>
      </main>
    );
  }

  // ==========================================
  // PANIER
  // ==========================================

  function CartDrawer() {
    return (
      <>
        {cartOpen && (
          <div
            className="cart-overlay"
            onClick={() => setCartOpen(false)}
          ></div>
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

              <p>Les frais de livraison seront confirmés par WhatsApp.</p>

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

  // ==========================================
  // AFFICHAGE FINAL
  // ==========================================

  return (
    <>
      <div className="announcement-bar">
        BLOK ROYAL — UNE MARQUE SÉNÉGALAISE
      </div>

      {Header()}

      {page === "accueil" && HomePage()}
      {page === "boutique" && ShopPage()}
      {page === "marque" && BrandPage()}
      {page === "lookbook" && LookbookPage()}
      {page === "contact" && ContactPage()}

      {Footer()}

      {CartDrawer()}
    </>
  );
}

export default App;
