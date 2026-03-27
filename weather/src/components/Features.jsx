import {
  Users,
  CalendarDays,
  FileHeart,
  Receipt,
  Package,
  FileText,
  ClipboardList,
  BarChart3,
  Printer,
  ShieldCheck,
  Building2,
  Mail,
  ScanLine,
  MessageSquare,
  PhoneCall,
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Gestion des Patients',
    description:
      'Centralisez toutes les informations de vos patients : coordonnées, antécédents, historique des consultations et documents.',
  },
  {
    icon: CalendarDays,
    title: 'Agenda & Rendez-vous',
    description:
      'Planifiez, gérez et suivez vos rendez-vous avec un agenda intuitif. Rappels automatiques et gestion de la salle d\'attente.',
  },
  {
    icon: FileHeart,
    title: 'Dossier Médical',
    description:
      'Dossier médical électronique complet et sécurisé. Consultations, diagnostics, traitements et résultats d\'examens.',
  },
  {
    icon: Receipt,
    title: 'Comptabilité & Finances',
    description:
      'Suivi des paiements, facturation, gestion des impayés, rapports financiers et intégration avec votre comptabilité.',
  },
  {
    icon: Package,
    title: 'Stock & Inventaire',
    description:
      'Gérez votre stock de médicaments et fournitures médicales. Alertes de stock bas et suivi des mouvements.',
  },
  {
    icon: FileText,
    title: 'Ordonnances',
    description:
      'Créez et imprimez vos ordonnances rapidement. Base de données de médicaments intégrée avec posologie et interactions.',
  },
  {
    icon: ClipboardList,
    title: 'Certificats Médicaux',
    description:
      'Générez tous types de certificats médicaux : arrêt de travail, aptitude, certificat médical initial et plus encore.',
  },
  {
    icon: BarChart3,
    title: 'Statistiques & Rapports',
    description:
      'Tableaux de bord détaillés, statistiques de votre activité, rapports personnalisables pour piloter votre cabinet.',
  },
  {
    icon: Printer,
    title: 'Modèles d\'Impression',
    description:
      'Paramétrez vos modèles d\'impression pour les ordonnances, certificats, courriers, fiches de consultation et documents administratifs.',
  },
  {
    icon: ShieldCheck,
    title: 'Mutuelles & Assurances',
    description:
      'Gérez les prises en charge, conventions, organismes assureurs, remboursements et suivi des dossiers de mutuelle.',
  },
  {
    icon: Building2,
    title: 'Activités Externes',
    description:
      'Suivez les interventions externes, visites hors cabinet, partenariats, campagnes et prestations réalisées en dehors de la clinique.',
  },
  {
    icon: Mail,
    title: 'Courrier & Rapports',
    description:
      'Créez, archivez et retrouvez rapidement vos courriers médicaux, comptes rendus, rapports administratifs et lettres de référence.',
  },
  {
    icon: ScanLine,
    title: 'Scan de Documents',
    description:
      'Numérisez les pièces patients, analyses, ordonnances externes et documents administratifs directement dans le dossier médical.',
  },
  {
    icon: MessageSquare,
    title: 'Messagerie Opérateurs',
    description:
      'Facilitez la communication entre secrétaire, médecin et opérateurs grâce à une messagerie interne rapide et contextualisée.',
  },
  {
    icon: PhoneCall,
    title: 'Appel Secrétaire',
    description:
      'Déclenchez des appels internes pour prévenir la secrétaire, organiser le flux patient et améliorer la coordination du cabinet.',
  },
];

export default function Features() {
  return (
    <section id="fonctionnalites" className="features section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Fonctionnalités</span>
          <h2 className="section-title">
            Tout ce dont vous avez besoin, en un seul logiciel
          </h2>
          <p className="section-subtitle">
            MediCab regroupe tous les outils essentiels pour gérer efficacement
            votre cabinet médical au quotidien.
          </p>
        </div>

        <div className="features__grid">
          {features.map((feature, index) => (
            <div className="features__card" key={index}>
              <div className="features__icon">
                <feature.icon size={24} />
              </div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
