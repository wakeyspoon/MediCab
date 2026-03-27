import {
  MonitorSmartphone,
  ShieldCheck,
  Headphones,
  RefreshCw,
  Zap,
  Globe,
} from 'lucide-react';

const advantages = [
  {
    icon: MonitorSmartphone,
    title: 'Simple & Intuitif',
    description:
      'Interface ergonomique conçue pour les médecins. Aucune compétence technique requise, prise en main immédiate.',
  },
  {
    icon: ShieldCheck,
    title: 'Sécurisé & Fiable',
    description:
      'Vos données patients sont protégées avec les plus hauts standards de sécurité. Sauvegarde automatique incluse.',
  },
  {
    icon: Headphones,
    title: 'Support Technique',
    description:
      'Notre équipe est disponible pour vous accompagner : installation, formation et assistance technique réactive.',
  },
  {
    icon: RefreshCw,
    title: 'Mises à Jour Régulières',
    description:
      'Bénéficiez de nouvelles fonctionnalités et améliorations continues, incluses dans votre licence.',
  },
  {
    icon: Zap,
    title: 'Rapide & Performant',
    description:
      'Logiciel optimisé pour une utilisation fluide même avec des milliers de dossiers patients.',
  },
  {
    icon: Globe,
    title: 'Adapté au Maroc',
    description:
      'Conçu spécifiquement pour les médecins marocains : langue française, réglementation locale, support de proximité.',
  },
];

export default function Advantages() {
  return (
    <section id="avantages" className="advantages section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Avantages</span>
          <h2 className="section-title">Pourquoi choisir MediCab ?</h2>
          <p className="section-subtitle">
            MediCab est bien plus qu'un logiciel — c'est un partenaire de
            confiance pour la gestion de votre cabinet médical.
          </p>
        </div>

        <div className="advantages__grid">
          {advantages.map((adv, index) => (
            <div className="advantages__card" key={index}>
              <div className="advantages__icon">
                <adv.icon size={28} />
              </div>
              <h3 className="advantages__title">{adv.title}</h3>
              <p className="advantages__desc">{adv.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
