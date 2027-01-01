
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentAdmin, logoutAdmin } from "../../services/authService";

import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Warehouse,
  Settings,
  LogOut,
  Menu,
  Bell,
  ArrowUpRight,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    async function checkAdmin() {
      try {
        const user = await getCurrentAdmin();

        if (!user) {
          navigate("/admin/login", { replace: true });
          return;
        }

        setAdmin(user);
      } catch (error) {
        console.error("Erreur de vérification :", error);
        navigate("/admin/login", { replace: true });
      } finally {
        setLoading(false);
      }
    }

    checkAdmin();
  }, [navigate]);

  async function handleLogout() {
    try {
      setLoggingOut(true);
      await logoutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Erreur de déconnexion :", error);
      setLoggingOut(false);
    }
  }

  if (loading) {
    return (
      <div className="admin-loading">
        Vérification de votre accès...
      </div>
    );
  }

  if (!admin) return null;

  const stats = [
    {
      label: "Produits",
      value: "--",
      icon: Package,
      description: "Catalogue",
    },
    {
      label: "Commandes",
      value: "--",
      icon: ShoppingBag,
      description: "Toutes les commandes",
    },
    {
      label: "Chiffre d'affaires",
      value: "--",
      icon: TrendingUp,
      description: "Données à connecter",
    },
    {
      label: "Clients",
      value: "--",
      icon: Users,
      description: "Base clients",
    },
  ];

  return (
    <main className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>BLOK ROYAL<span>.</span></h2>
          <p>MANAGEMENT SYSTEM</p>
        </div>

        <div className="admin-nav-label">MENU PRINCIPAL</div>

        <nav className="admin-nav">

          <button className="admin-nav-item active">
            <LayoutDashboard size={19} />
            <span>Vue générale</span>
          </button>

          <button className="admin-nav-item" disabled>
            <Package size={19} />
            <span>Produits</span>
            <small>Bientôt</small>
          </button>

          <button className="admin-nav-item" disabled>
            <ShoppingBag size={19} />
            <span>Commandes</span>
            <small>Bientôt</small>
          </button>

          <button className="admin-nav-item" disabled>
            <Warehouse size={19} />
            <span>Stocks</span>
            <small>Bientôt</small>
          </button>

        </nav>

        <div className="admin-sidebar-bottom">

          <div className="admin-nav-label">CONFIGURATION</div>

          <button className="admin-nav-item" disabled>
            <Settings size={19} />
            <span>Paramètres</span>
          </button>

          <div className="admin-sidebar-divider" />

          <div className="admin-user">
            <div className="admin-avatar">
              {admin.email?.charAt(0).toUpperCase()}
            </div>

            <div className="admin-user-info">
              <strong>Administrateur</strong>
              <span>{admin.email}</span>
            </div>
          </div>

          <button
            className="admin-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={18} />
            {loggingOut ? "Déconnexion..." : "Déconnexion"}
          </button>

        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <section className="admin-main">

        <header className="admin-topbar">

          <div className="admin-mobile-brand">
            <h2>BLOK ROYAL<span>.</span></h2>
          </div>

          <div className="admin-breadcrumb">
            <span>Administration</span>
            <span>/</span>
            <strong>Vue générale</strong>
          </div>

          <div className="admin-topbar-right">
            <button className="admin-icon-button" title="Notifications">
              <Bell size={19} />
            </button>

            <div className="admin-topbar-avatar">
              {admin.email?.charAt(0).toUpperCase()}
            </div>
          </div>

        </header>

        <div className="admin-content">

          {/* TITRE */}
          <div className="admin-page-heading">

            <div>
              <span className="admin-eyebrow">
                ESPACE ADMINISTRATEUR
              </span>

              <h1>Vue générale<span>.</span></h1>

              <p>
                Bienvenue dans votre espace de gestion BLOK ROYAL.
              </p>
            </div>

            <button
              className="admin-primary-button"
              onClick={() => alert("La gestion des produits arrive à la prochaine étape.")}
            >
              <Plus size={18} />
              Ajouter un produit
            </button>

          </div>

          {/* STATISTIQUES */}
          <div className="admin-section-heading">
            <h2>APERÇU DE LA BOUTIQUE</h2>
            <span>DONNÉES EN COURS DE CONFIGURATION</span>
          </div>

          <div className="admin-stats-grid">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="admin-stat-card" key={stat.label}>

                  <div className="admin-stat-top">
                    <span>{stat.label}</span>
                    <div className="admin-stat-icon">
                      <Icon size={20} />
                    </div>
                  </div>

                  <strong className="admin-stat-value">
                    {stat.value}
                  </strong>

                  <span className="admin-stat-description">
                    {stat.description}
                  </span>

                </article>
              );
            })}

          </div>

          {/* ACTIVITÉ */}
          <div className="admin-bottom-grid">

            <section className="admin-panel admin-activity">

              <div className="admin-panel-heading">
                <div>
                  <span className="admin-eyebrow">SUIVI</span>
                  <h2>Activité récente</h2>
                </div>

                <ArrowUpRight size={20} />
              </div>

              <div className="admin-empty-state">
                <div className="admin-empty-icon">
                  <ShoppingBag size={26} />
                </div>

                <h3>Aucune activité pour le moment</h3>

                <p>
                  Les nouvelles commandes et les actions sur les produits
                  apparaîtront ici.
                </p>
              </div>

            </section>

            <section className="admin-panel admin-quick-panel">

              <span className="admin-eyebrow">RACCOURCIS</span>
              <h2>Gestion rapide</h2>

              <div className="admin-quick-item">
                <div className="admin-quick-icon">
                  <Package size={19} />
                </div>

                <div>
                  <strong>Catalogue produits</strong>
                  <span>Gérer les articles de la boutique</span>
                </div>
              </div>

              <div className="admin-quick-item">
                <div className="admin-quick-icon">
                  <ShoppingBag size={19} />
                </div>

                <div>
                  <strong>Commandes</strong>
                  <span>Suivre les achats des clients</span>
                </div>
              </div>

            </section>

          </div>

          <footer className="admin-footer">
            <span>BLOK ROYAL © 2027</span>
            <span>ADMINISTRATION • VERSION 1.0</span>
          </footer>

        </div>
      </section>

    </main>
  );
}

export default AdminDashboard;
