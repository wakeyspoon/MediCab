import {
  UserCheck,
  CalendarClock,
  Stethoscope,
  Wallet,
  Warehouse,
  FileOutput,
  ShieldCheck,
  ScanLine,
  MessageSquare,
  Printer,
  Building2,
  PhoneCall,
} from 'lucide-react';

const modules = [
  {
    icon: UserCheck,
    title: 'Module Patient',
    description:
      'Gérez l\'ensemble du parcours patient de manière fluide et intuitive.',
    features: [
      'Fiche patient complète avec photo',
      'Historique des visites et consultations',
      'Documents et analyses attachés',
      'Recherche rapide et filtres avancés',
      'Import / Export des données',
    ],
  },
  {
    icon: CalendarClock,
    title: 'Module Agenda',
    description:
      'Un agenda médical intelligent pour optimiser votre emploi du temps.',
    features: [
      'Vue jour, semaine et mois',
      'Gestion de la salle d\'attente',
      'Rappels par SMS (optionnel)',
      'Rendez-vous récurrents',
      'Statistiques de fréquentation',
    ],
  },
  {
    icon: Stethoscope,
    title: 'Module Consultation',
    description:
      'Rédigez vos consultations rapidement grâce aux modèles personnalisables.',
    features: [
      'Modèles de consultation prédéfinis',
      'Examen clinique structuré',
      'Prescriptions et ordonnances',
      'Certificats médicaux',
      'Lettres de référence',
    ],
  },
  {
    icon: Wallet,
    title: 'Module Comptabilité',
    description:
      'Suivez vos finances et gardez le contrôle sur votre trésorerie.',
    features: [
      'Facturation et reçus',
      'Suivi des paiements',
      'Gestion des impayés',
      'Rapports financiers détaillés',
      'Export comptable',
    ],
  },
  {
    icon: Warehouse,
    title: 'Module Stock',
    description:
      'Gardez le contrôle total sur votre inventaire de médicaments et fournitures.',
    features: [
      'Inventaire en temps réel',
      'Alertes de stock minimum',
      'Historique des mouvements',
      'Gestion des fournisseurs',
      'Rapports de consommation',
    ],
  },
  {
    icon: FileOutput,
    title: 'Module Documents',
    description:
      'Générez et archivez tous vos documents médicaux en quelques clics.',
    features: [
      'Ordonnances personnalisées',
      'Certificats médicaux',
      'Comptes rendus opératoires',
      'Lettres de correspondance',
      'Impression et archivage PDF',
    ],
  },
  {
    icon: Printer,
    title: 'Module Impression',
    description:
      'Standardisez tous vos documents avec des modèles d\'impression configurables selon votre spécialité.',
    features: [
      'Paramétrage des entêtes et pieds de page',
      'Modèles pour ordonnances et certificats',
      'Impression des courriers et rapports',
      'Personnalisation par praticien',
      'Export PDF et historique des impressions',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Module Mutuelle & Assurance',
    description:
      'Pilotez les conventions et les dossiers de prise en charge sans perdre d\'informations.',
    features: [
      'Fiches organismes et mutuelles',
      'Suivi des prises en charge',
      'Gestion des remboursements',
      'Pièces justificatives attachées',
      'Etat des dossiers en attente',
    ],
  },
  {
    icon: Building2,
    title: 'Module Activités Externes',
    description:
      'Centralisez les actes, interventions et visites réalisés hors du cabinet principal.',
    features: [
      'Planification des déplacements',
      'Suivi des consultations externes',
      'Gestion des partenaires et structures',
      'Rapports d\'intervention',
      'Historique par patient ou activité',
    ],
  },
  {
    icon: ScanLine,
    title: 'Module Numérisation',
    description:
      'Intégrez rapidement tous les documents scannés dans le bon dossier patient.',
    features: [
      'Scan des documents administratifs',
      'Classement automatique par catégorie',
      'Visualisation rapide dans le dossier',
      'Archivage sécurisé des pièces',
      'Recherche par mot-clé ou date',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Module Communication Interne',
    description:
      'Fluidifiez les échanges entre secrétaire, médecin et opérateurs depuis l\'application.',
    features: [
      'Messagerie interne entre opérateurs',
      'Notifications contextuelles',
      'Messages liés au dossier patient',
      'Suivi des demandes en attente',
      'Historique des conversations',
    ],
  },
  {
    icon: PhoneCall,
    title: 'Module Appel Secrétaire',
    description:
      'Améliorez l\'organisation de l\'accueil avec un système d\'appel simple et rapide.',
    features: [
      'Appel secrétaire depuis la consultation',
      'Gestion de la file d\'attente',
      'Coordination patient et salle',
      'Notifications d\'appel en temps réel',
      'Traçabilité des appels internes',
    ],
  },
];

export default function Modules() {
  return (
    <section id="modules" className="modules section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Modules</span>
          <h2 className="section-title">Des modules puissants et intégrés</h2>
          <p className="section-subtitle">
            Chaque module est conçu pour répondre à un besoin précis de votre
            pratique médicale, tout en restant parfaitement intégré aux autres.
          </p>
        </div>

        <div className="modules__grid">
          {modules.map((mod, index) => (
            <div className="modules__card" key={index}>
              <div className="modules__card-header">
                <div className="modules__icon">
                  <mod.icon size={24} />
                </div>
                <h3 className="modules__card-title">{mod.title}</h3>
              </div>
              <p className="modules__card-desc">{mod.description}</p>
              <ul className="modules__features">
                {mod.features.map((feat, i) => (
                  <li key={i}>
                    <span className="modules__check">✓</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
