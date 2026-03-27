import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__bg">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
      </div>

      <div className="container hero__content">
        <div className="hero__badge">
          🏥 Logiciel de gestion médicale N°1 au Maroc
        </div>
        <h1 className="hero__title">
          La solution complète pour la gestion de votre
          <span className="hero__highlight"> cabinet médical</span>
        </h1>
        <p className="hero__subtitle">
          MediCab simplifie la gestion quotidienne de votre cabinet : patients,
          rendez-vous, dossiers médicaux, comptabilité, stock et bien plus encore.
          Concentrez-vous sur vos patients, nous gérons le reste.
        </p>
        <div className="hero__actions">
          <a href="#demo" className="btn btn-white">
            Demander une démo gratuite
            <ArrowRight size={18} />
          </a>
          <a href="#fonctionnalites" className="btn btn-outline-white">
            <Play size={18} />
            Découvrir les fonctionnalités
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <strong>500+</strong>
            <span>Médecins</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>100K+</strong>
            <span>Patients gérés</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <strong>50+</strong>
            <span>Villes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
