
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../../services/authService";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Impossible de se connecter.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-logo">BLOK ROYAL</div>

        <span className="eyebrow">ESPACE SÉCURISÉ</span>
        <h1>ADMINISTRATION</h1>
        <p>Connectez-vous pour gérer votre boutique.</p>

        <form onSubmit={handleSubmit}>
          <label>
            ADRESSE E-MAIL
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@email.com"
              required
            />
          </label>

          <label>
            MOT DE PASSE
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Votre mot de passe"
              required
            />
          </label>

          {error && <p className="admin-error">{error}</p>}

          <button
            type="submit"
            className="button button-dark"
            disabled={loading}
          >
            {loading ? "CONNEXION..." : "SE CONNECTER"}
            <ArrowUpRight size={18} />
          </button>
        </form>

        <a href="/" className="admin-back">
          <LockKeyhole size={14} />
          Retour à la boutique
        </a>
      </div>
    </main>
  );
}

export default AdminLogin;
