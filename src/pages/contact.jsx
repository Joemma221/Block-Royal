
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

function Contact({ whatsappNumber }) {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleContactSubmit(event) {
    event.preventDefault();

    const message = `Bonjour BLOK ROYAL !\n\nNom : ${contactForm.name}\nE-mail : ${contactForm.email}\nSujet : ${contactForm.subject}\n\nMessage :\n${contactForm.message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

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
              href={`https://wa.me/${whatsappNumber}`}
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

          <button className="button button-dark" type="submit">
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

export default Contact;
