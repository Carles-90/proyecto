const lightingIdeas = [
  {
    index: "A",
    title: "Ambiente",
    description: "Luz cálida y atmósferas cuidadas que hacen que cada espacio se sienta especial.",
    tag: "Villas · Cenas · Bodas",
  },
  {
    index: "B",
    title: "Movimiento",
    description: "Color, haces y ritmo para acompañar la música y encender la pista.",
    tag: "Fiestas · Clubs · DJs",
  },
  {
    index: "C",
    title: "Escena",
    description: "Una puesta en escena a medida, pensada para el lugar y el momento.",
    tag: "Marcas · Shows · Eventos",
  },
];

export function OfferingsSection() {
  return (
    <section className="offerings-section section-wrap" id="iluminacion" aria-labelledby="offerings-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow eyebrow-dark">Diseñada para sentirse</p>
          <h2 id="offerings-title">La luz cambia<br />la forma de vivirlo.</h2>
        </div>
        <p className="section-intro">
          No se trata solo de iluminar. Se trata de encontrar el tono exacto para cada lugar, cada celebración y cada recuerdo.
        </p>
      </div>
      <div className="offerings-grid">
        {lightingIdeas.map((idea) => (
          <article className="offering-card" key={idea.index}>
            <span className="offering-index font-mono">{idea.index}</span>
            <div className="offering-mark" aria-hidden="true"><span /></div>
            <h3>{idea.title}</h3>
            <p>{idea.description}</p>
            <span className="offering-tag">{idea.tag}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
