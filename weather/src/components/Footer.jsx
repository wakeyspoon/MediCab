import { Stethoscope } from 'lucide-react';

const footerLinks = {
  Produit: [
    { label: 'Fonctionnalités', href: '#fonctionnalites' },
    { label: 'Modules', href: '#modules' },
    { label: 'Avantages', href: '#avantages' },
    { label: 'Demander une démo', href: '#demo' },
  ],
  Entreprise: [
    { label: 'À propos', href: '#' },
    { label: 'Contact', href: '#contact' },
    { label: 'Blog', href: '#' },
    { label: 'Carrières', href: '#' },
  ],
  Support: [
    { label: 'Centre d\'aide', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Mises à jour', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#accueil" className="footer__logo">
              <Stethoscope size={24} />
              <span>MediCab</span>
            </a>
            <p className="footer__desc">
              La solution complète pour la gestion de votre cabinet médical.
              Simplifiez votre quotidien et concentrez-vous sur vos patients.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div className="footer__col" key={category}>
              <h4 className="footer__col-title">{category}</h4>
              <ul>
                {links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} MediCab. Tous droits réservés.</p>
          <div className="footer__bottom-links">
            <a href="#">Politique de confidentialité</a>
            <a href="#">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
