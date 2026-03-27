import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: 'Maroc',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+212 XXX XXX XXX',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@medicab.ma',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lun - Ven : 9h - 18h',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Contactez-nous</h2>
          <p className="section-subtitle">
            Une question ? Besoin d'informations ? Notre équipe est à votre
            disposition pour vous aider.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            {contactInfo.map((item, index) => (
              <div className="contact__info-item" key={index}>
                <div className="contact__info-icon">
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="contact__info-label">{item.label}</div>
                  <div className="contact__info-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-name">Nom</label>
                <input id="contact-name" type="text" placeholder="Votre nom" required />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" placeholder="votre@email.com" required />
              </div>
            </div>
            <div className="contact__field">
              <label htmlFor="contact-subject">Sujet</label>
              <input id="contact-subject" type="text" placeholder="Sujet de votre message" required />
            </div>
            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Votre message..."
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
