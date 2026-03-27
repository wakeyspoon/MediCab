import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function Demo() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="demo section">
      <div className="demo__bg">
        <div className="demo__shape demo__shape--1" />
        <div className="demo__shape demo__shape--2" />
      </div>

      <div className="container">
        <div className="demo__inner">
          <div className="demo__text">
            <span className="section-label" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Démo Gratuite
            </span>
            <h2 className="demo__title">
              Prêt à transformer la gestion de votre cabinet ?
            </h2>
            <p className="demo__subtitle">
              Découvrez MediCab en action. Remplissez le formulaire et notre
              équipe vous contactera pour organiser une démonstration
              personnalisée et gratuite.
            </p>
            <ul className="demo__benefits">
              <li><CheckCircle size={18} /> Démonstration personnalisée</li>
              <li><CheckCircle size={18} /> Installation et formation incluses</li>
              <li><CheckCircle size={18} /> Support technique dédié</li>
              <li><CheckCircle size={18} /> Sans engagement</li>
            </ul>
          </div>

          <div className="demo__form-card">
            {submitted ? (
              <div className="demo__success">
                <CheckCircle size={48} />
                <h3>Merci pour votre demande !</h3>
                <p>
                  Notre équipe vous contactera dans les plus brefs délais pour
                  organiser votre démonstration.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="demo__form">
                <h3 className="demo__form-title">Demander une démo</h3>
                <div className="demo__field">
                  <label htmlFor="demo-name">Nom complet</label>
                  <input
                    id="demo-name"
                    type="text"
                    placeholder="Dr. Mohammed Alami"
                    required
                  />
                </div>
                <div className="demo__field">
                  <label htmlFor="demo-email">Email</label>
                  <input
                    id="demo-email"
                    type="email"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
                <div className="demo__field">
                  <label htmlFor="demo-phone">Téléphone</label>
                  <input
                    id="demo-phone"
                    type="tel"
                    placeholder="+212 6XX XXX XXX"
                    required
                  />
                </div>
                <div className="demo__field">
                  <label htmlFor="demo-specialty">Spécialité</label>
                  <select id="demo-specialty" required defaultValue="">
                    <option value="" disabled>
                      Choisir votre spécialité
                    </option>
                    <option>Médecine Générale</option>
                    <option>Pédiatrie</option>
                    <option>Gynécologie</option>
                    <option>Cardiologie</option>
                    <option>Dermatologie</option>
                    <option>Ophtalmologie</option>
                    <option>ORL</option>
                    <option>Dentaire</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="demo__field">
                  <label htmlFor="demo-city">Ville</label>
                  <input
                    id="demo-city"
                    type="text"
                    placeholder="Casablanca"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary demo__submit">
                  Envoyer ma demande
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
