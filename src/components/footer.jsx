
import { Camera } from "lucide-react";

function Footer({ navLinks, navigateTo }) {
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

export default Footer;
