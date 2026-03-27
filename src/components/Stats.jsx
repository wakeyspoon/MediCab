const stats = [
  { value: '500+', label: 'Médecins utilisateurs' },
  { value: '100K+', label: 'Patients gérés' },
  { value: '50+', label: 'Villes couvertes' },
  { value: '10+', label: "Années d'expérience" },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, index) => (
            <div className="stats__item" key={index}>
              <div className="stats__value">{stat.value}</div>
              <div className="stats__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
